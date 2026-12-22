"""Installs the app on a running emulator (or a phone with USB debugging) and plays it.

    python3 android/test/play.py app-debug.apk results-folder

Needs adb and `pip install websocket-client`. Prints what happened and saves pictures.
"""
import base64, json, os, re, subprocess, sys, time, urllib.request
import websocket

APK, OUT = sys.argv[1], sys.argv[2]
PKG = 'io.github.kindar29.noteadventure'
HERE = os.path.dirname(os.path.abspath(__file__))
os.makedirs(OUT, exist_ok=True)
log = open(f'{OUT}/result.txt', 'w')
bad = []


def out(*a):
    s = ' '.join(str(x) for x in a)
    print(s, flush=True); log.write(s + '\n'); log.flush()


def check(name, ok, extra=''):
    out('PASS' if ok else 'FAIL', name, extra)
    if not ok: bad.append(name)


def adb(*a, timeout=60):
    return subprocess.run(['adb', *a], capture_output=True, timeout=timeout)


def sh(cmd, timeout=60):
    return adb('shell', cmd, timeout=timeout).stdout.decode(errors='replace').strip()


def shot(name):
    raw = adb('exec-out', 'screencap', '-p').stdout
    open(f'{OUT}/{name}.png', 'wb').write(raw)


def tap_text(pattern, tries=6, hold=0, up=0):
    """Taps a button of Android itself, for example in the permission question.
    hold: keep the finger down for so many milliseconds; up: tap so many pixels above the text."""
    for _ in range(tries):
        sh('uiautomator dump /sdcard/w.xml')
        x = sh('cat /sdcard/w.xml')
        for node in re.findall(r'<node [^>]*>', x):
            if re.search(pattern, node):
                b = re.search(r'bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"', node)
                l, t, r, d = map(int, b.groups())
                x, y = (l + r) // 2, (t + d) // 2 - up
                sh(f'input swipe {x} {y} {x} {y} {hold}' if hold else f'input tap {x} {y}')
                return True
        time.sleep(1)
    return False


class Page:
    """Talks to the page inside the app."""
    def __init__(self):
        pid = ''
        for _ in range(40):
            pid = sh(f'pidof {PKG}').split(' ')[0]
            if pid and f'webview_devtools_remote_{pid}' in sh('cat /proc/net/unix'): break
            time.sleep(1)
        adb('forward', 'tcp:9222', f'localabstract:webview_devtools_remote_{pid}')
        for _ in range(30):
            try:
                pages = json.load(urllib.request.urlopen('http://127.0.0.1:9222/json', timeout=5))
                url = [p for p in pages if 'appassets' in p.get('url', '')][0]['webSocketDebuggerUrl']
                break
            except Exception:
                time.sleep(1)
        self.ws = websocket.create_connection(url, timeout=120, suppress_origin=True)
        self.n = 0; self.errors = []
        self.call('Runtime.enable'); self.call('Page.enable')

    def call(self, method, **params):
        self.n += 1
        self.ws.send(json.dumps({'id': self.n, 'method': method, 'params': params}))
        while True:
            m = json.loads(self.ws.recv())
            if m.get('method') == 'Runtime.exceptionThrown':
                d = m['params']['exceptionDetails']
                self.errors.append(d.get('exception', {}).get('description', d.get('text')))
            if m.get('id') == self.n: return m.get('result', m)

    def js(self, code):
        r = self.call('Runtime.evaluate', expression=code, awaitPromise=True, returnByValue=True, userGesture=True)
        if 'exceptionDetails' in r: raise RuntimeError(json.dumps(r['exceptionDetails'])[:600])
        return r['result'].get('value')

    def wait(self, code, secs=15):
        end = time.time() + secs
        while time.time() < end:
            if self.js(f'!!({code})'): return True
            time.sleep(.15)
        return False


def launch():
    sh(f'am start -W -n {PKG}/.MainActivity')


sdk = int(sh('getprop ro.build.version.sdk'))
out('Android', sh('getprop ro.build.version.release'), 'API', sdk, sh('wm size'), sh('wm density'))
# messages about other apps of the emulator must not cover the game
sh('settings put global hide_error_dialogs 1; settings put secure anr_show_background 0; am broadcast -a android.intent.action.CLOSE_SYSTEM_DIALOGS')
sh('settings put global window_animation_scale 0; settings put global transition_animation_scale 0; settings put global animator_duration_scale 0')
sh('settings put system accelerometer_rotation 0; settings put system user_rotation 0')
adb('uninstall', PKG)
r = adb('install', APK, timeout=180)
check('installs', b'Success' in r.stdout, (r.stdout + r.stderr).decode()[-200:].strip())
adb('logcat', '-c')
launch(); time.sleep(8)
p = Page(); p.wait("window.NoteAdventure||document.body.innerText.indexOf('Update needed')>=0", 40); time.sleep(2); shot('01-home')
ua = p.js('navigator.userAgent'); out(ua)
chrome = int(re.search(r'Chrome/(\d+)', ua)[1])
if chrome < 80:
    # a WebView this old cannot run the game: it must say so instead of staying blank
    check('old WebView: shows how to update', 'Update needed' in p.js('document.body.innerText'))
    out('RESULT', 'FAILED ' + ', '.join(bad) if bad else 'OK'); sys.exit(1 if bad else 0)
check('game starts', p.js('window.NoteAdventure&&NoteAdventure.version') == '2.2.0')
check('own typeface loads', p.wait("document.fonts.check('700 20px Grandstander')"))
check('page is secure', p.js('window.isSecureContext'))
check('no internet permission', 'android.permission.INTERNET' not in sh(f'dumpsys package {PKG}'))
out('page', p.js("innerWidth+'x'+innerHeight+' at '+devicePixelRatio"))

# ------------------------------------------------ the microphone question: no, then yes
p.js("document.querySelector('.lv[data-id=\"1-1\"]').click()"); time.sleep(.6); shot('02-level')
p.js("document.getElementById('st').click()"); time.sleep(.4); shot('03-why-the-microphone')
p.js("document.getElementById('ok').click()"); time.sleep(2.5); shot('04-android-asks')
check('Android asks for the microphone', tap_text(r'(?i)text="(don.t allow|deny)"'))
check('after "no": explains and offers settings', p.wait("document.getElementById('perm')", 8)); time.sleep(.5); shot('05-refused')
p.js("document.getElementById('perm').click()"); time.sleep(3)
check('opens the settings page', 'settings' in sh("dumpsys activity activities | grep -E 'mResumedActivity|topResumedActivity|ResumedActivity' | head -3").lower())
sh('input keyevent KEYCODE_BACK'); time.sleep(1.5); launch(); time.sleep(1)
p.js("document.getElementById('ok')&&document.getElementById('ok').click()"); time.sleep(.5)
p.js("document.querySelector('.lv[data-id=\"1-1\"]').click()"); p.js("document.getElementById('st').click()"); time.sleep(.3)
p.js("document.getElementById('ok').click()"); time.sleep(2.5)
check('Android asks again', tap_text(r'(?i)text="(while using the app|allow|only this time)"'))
ok = p.wait("NoteAdventure.round&&NoteAdventure.round.type==='check'&&!NoteAdventure.round.paused", 12)
check('real microphone opens', ok, '' if ok else p.js("document.getElementById('sheet').innerText"))
time.sleep(3); shot('06-sound-check')
out('sound level from the microphone', p.js('NoteAdventure.ear&&NoteAdventure.ear.level'))

# ------------------------------------------------ leaving the app closes the microphone
if ok:
    sh('input keyevent KEYCODE_HOME'); time.sleep(2); launch(); time.sleep(1.5)
    check('pauses when you leave the app', p.js("NoteAdventure.round&&NoteAdventure.round.paused&&!document.getElementById('veil').hidden")); shot('07-paused')
sh('input keyevent KEYCODE_BACK'); time.sleep(1)
check('Back leaves the round', p.js("!document.getElementById('home').hidden&&!NoteAdventure.round"))

# ------------------------------------------------ a robot plays with a made-up piano
sh(f'pm grant {PKG} android.permission.RECORD_AUDIO')
p.call('Page.addScriptToEvaluateOnNewDocument', source=open(f'{HERE}/piano.js').read())
p.js("localStorage.setItem('nt_set',JSON.stringify({ok:true,unlock:true}))"); p.call('Page.reload'); time.sleep(3)


def song(sid, gap, over):
    p.js(f"document.querySelector('#nav [data-t=songs]').click();document.querySelector('.tile[data-g=\"'+Songs.byId['{sid}'].g+'\"]').click();document.querySelector('.song[data-id=\"{sid}\"]').click();document.getElementById('a1').click()")
    p.wait("NoteAdventure.round&&NoteAdventure.round.type==='song'&&!NoteAdventure.round.paused")
    time.sleep(.6); secs = p.js(f'playAll({gap},{over})'); time.sleep(secs / 2); shot('08-song-' + sid); time.sleep(secs / 2 + 1.2)
    r = p.js("(()=>{const r=NoteAdventure.round;return r&&{freed:r.freed,first:r.clean,of:r.notes.length,over:r.over}})()")
    out(f'song {sid}: {1 / gap:.1f} notes a second, freed {r["freed"]} of {r["of"]}, first try {r["first"]}')
    time.sleep(1.5); p.js('goBack()'); time.sleep(.3)
    if p.js("!document.getElementById('play').hidden"): p.js('goBack()'); time.sleep(.3)
    return r


r = song('twinkle', .5, .04); check('hears a song at 2 notes a second', r['freed'] >= r['of'] - 1)
r = song('rooftop', .36, .03); check('hears a song at 2.8 notes a second', r['freed'] >= r['of'] - 3)

# ------------------------------------------------ two hands
for lv in ('15-3', '16-1', '15-4'):
    p.js(f"document.querySelector('#nav [data-t=quest]').click();document.querySelector('.lv[data-id=\"{lv}\"]').click();document.getElementById('st').click()")
    p.wait("NoteAdventure.round&&NoteAdventure.round.hands&&!NoteAdventure.round.paused"); time.sleep(1.2); shot('08-hands-' + lv)
    r = p.js('robot2(.3,60)'); out(f'two hands, level {lv}:', json.dumps(r))
    check(f'hears two hands in level {lv}', r['over'] and r['first'] >= r['of'] * .95 and r['again'] <= r['of'] * .1)
    time.sleep(1.6); p.js('goBack()'); time.sleep(.3)
    if p.js("!document.getElementById('play').hidden"): p.js('goBack()'); time.sleep(.3)

# ------------------------------------------------ a MIDI file from the phone, through Android's own file picker


def midi():
    """Two tracks: a tune for the right hand and long notes for the left."""
    def track(name, notes):
        b = bytes([0, 255, 3, len(name)]) + name.encode()
        for m, d in notes:
            b += bytes([0, 144, m, 80]) + bytes([128 | d * 96 >> 7, d * 96 & 127, 128, m, 0])
        b += bytes([0, 255, 47, 0])
        return b'MTrk' + len(b).to_bytes(4, 'big') + b
    r = [(64, 1), (64, 1), (65, 1), (67, 1), (67, 1), (65, 1), (64, 1), (62, 1), (60, 1), (60, 1), (62, 1), (64, 1), (64, 2), (62, 2)]
    return b'MThd' + bytes([0, 0, 0, 6, 0, 1, 0, 2, 0, 96]) + track('Right', r) + track('Left', [(48, 4), (55, 4), (52, 4), (43, 4)])


open(f'{OUT}/note-test.mid', 'wb').write(midi())
adb('push', f'{OUT}/note-test.mid', '/sdcard/Download/note-test.mid')
sh('am broadcast -a android.intent.action.MEDIA_SCANNER_SCAN_FILE -d file:///sdcard/Download/note-test.mid')
sh('content call --uri content://media --method scan_volume --arg external_primary'); time.sleep(2)
p.js("document.querySelector('#nav [data-t=songs]').click();document.querySelector('.tile[data-g=me]').click()"); time.sleep(.4)
p.js("document.getElementById('m3').click()"); time.sleep(4); shot('08e-file-picker')
top = sh("dumpsys activity activities | grep -E 'mResumedActivity|topResumedActivity|ResumedActivity' | head -2")
check('Android shows its file picker', 'documentsui' in top.lower(), top)
found = tap_text(r'(?i)text="note-test\.mid"', 2)
if not found:
    # the list of places is behind the menu button at the top left
    tap_text(r'(?i)content-desc="(show roots|open navigation drawer|[^"]*roots[^"]*)"', 2); time.sleep(1.5); shot('08f-places')
    tap_text(r'(?i)text="downloads?"', 2); time.sleep(2.5); shot('08g-downloads'); found = tap_text(r'(?i)text="note-test\.mid"', 3)
if found:
    read = p.wait("document.getElementById('mr')", 8)
    if not read:
        # The picker of Android 11 only listens to a real finger, not to the taps of this test.
        # It does listen to a keyboard: move to the file, then press Enter.
        for _ in range(16):
            sh('input keyevent KEYCODE_TAB'); time.sleep(.3); sh('uiautomator dump /sdcard/w.xml'); x = sh('cat /sdcard/w.xml')
            box = lambda n: tuple(map(int, re.search(r'bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"', n).groups()))
            name = [box(n) for n in re.findall(r'<node [^>]*>', x) if re.search(r'(?i)text="note-test\.mid"', n)]
            on = [box(n) for n in re.findall(r'<node [^>]*>', x) if 'focused="true"' in n]
            if name and any(o[0] <= name[0][0] and o[1] <= name[0][1] and o[2] >= name[0][2] and o[3] >= name[0][3] and o[3] - o[1] < 900 for o in on):
                sh('input keyevent KEYCODE_ENTER'); break
    read = read or p.wait("document.getElementById('mr')", 6)
    check('the app reads the chosen file', read); time.sleep(.6); shot('08h-midi')
    out('hands:', p.js("[...document.querySelectorAll('#sheet select')].map(s=>s.selectedOptions[0].text).join(' / ')"))
    p.js("document.getElementById('y').click();document.getElementById('y').click()"); time.sleep(.6)
    check('keeps the song from the file', p.js("JSON.parse(localStorage.getItem('nt_own')).map(s=>s.count+'+'+s.l.split(' ').length).join()") == '14+4', p.js("localStorage.getItem('nt_own')"))
    p.js("document.querySelector('#hd [data-v=b]').click();document.getElementById('a1').click()"); p.wait("NoteAdventure.round&&!NoteAdventure.round.paused"); time.sleep(1); shot('08i-midi-song')
    r = p.js('robot2(.3,40)'); out('song from the file:', json.dumps(r)); check('plays the song from the file', r['over'] and r['first'] >= r['of'] - 1)
    time.sleep(1.5); p.js('goBack()'); time.sleep(.3)
    if p.js("!document.getElementById('play').hidden"): p.js('goBack()'); time.sleep(.3)
else:
    out('SKIP the file was not in the list of this emulator'); sh('input keyevent KEYCODE_BACK'); time.sleep(1.5); launch(); time.sleep(1)
    p.js("document.getElementById('veil').hidden||goBack()")
own = p.js("JSON.parse(localStorage.getItem('nt_own')||'[]').length")

# ------------------------------------------------ the band, and a song of one's own
p.js("document.querySelector('#nav [data-t=songs]').click()"); time.sleep(.4); shot('08a-styles')
p.js("document.querySelector('.tile[data-g=rock]').click();document.querySelector('.song[data-id=punk]').click();document.getElementById('a4').click()"); time.sleep(7); shot('08b-band')
check('listens with the band', p.js("NoteAdventure.round&&NoteAdventure.round.type==='listen'&&NoteAdventure.round.i") or 0)
p.js('goBack()'); time.sleep(.4); p.js('goBack()'); time.sleep(.4)
p.js("document.querySelector('#nav [data-t=songs]').click();document.querySelector('.tile[data-g=me]').click();document.getElementById('m1').click()")
p.wait("NoteAdventure.round&&NoteAdventure.round.type==='write'&&!NoteAdventure.round.paused"); time.sleep(.6)
for m in (64, 62, 60, 62, 64): p.js(f'press({m},.3)'); time.sleep(.6)
time.sleep(.6); got = p.js("NoteAdventure.round.keys.join(' ')"); check('writes down a song played once', got == '64 62 60 62 64', got); shot('08c-my-song')
p.js("document.getElementById('fin').click();document.getElementById('y').click()"); time.sleep(.5)
check('keeps the song', p.js("JSON.parse(localStorage.getItem('nt_own')).length") == own + 1); shot('08d-saved'); p.js("document.getElementById('cl').click()")

p.js("document.querySelector('#nav [data-t=nonstop]').click()"); time.sleep(.3); shot('09-nonstop-menu'); p.js("document.getElementById('ns').click()")
p.wait("NoteAdventure.round&&NoteAdventure.round.type==='nonstop'&&!NoteAdventure.round.paused")
fps = p.js("new Promise(d=>{let n=0,t=performance.now();const f=()=>{n++;performance.now()-t<3000?requestAnimationFrame(f):d(Math.round(n/3))};f()})")
out('pictures a second while playing (emulator without a graphics chip):', fps)
if p.js('NoteAdventure.round.over'):
    p.js("document.getElementById('ag')&&document.getElementById('ag').click()"); time.sleep(1)
r = p.js('robot(.12,30)'); shot('10-nonstop'); out('nonstop for 30 s:', json.dumps(r))
check('nonstop runs and gets faster', r['freed'] > 15 and r['speed'][-1] > r['speed'][0])
cost = p.js("(()=>{const e=NoteAdventure.ear,b=new Float32Array(4096);for(let i=0;i<4096;i++)b[i]=.2*Math.sin(i*.0342)+.1*Math.sin(i*.0684);const t=performance.now();for(let k=0;k<200;k++)e.frame(b,1e4+k*.02,60,.01);const d=(performance.now()-t)/200;e.reset();return +d.toFixed(2)})()")
out('one listening step takes', cost, 'ms')
if not p.js('NoteAdventure.round.over'): p.js('press(NoteAdventure.round.target().m+1,.4)')
check('a wrong key ends the run', p.wait("document.getElementById('ag')", 15)); time.sleep(.8); shot('11-run-over')
p.js('goBack()'); time.sleep(.5)
gems = p.js('NoteAdventure.prog.gems')

# ------------------------------------------------ turned sideways, closed and opened again
sh('settings put system user_rotation 1'); time.sleep(2.5); shot('12-sideways')
p.js("document.querySelector('#nav [data-t=quest]').click();document.querySelector('.lv[data-id=\"2-5\"]').click();document.getElementById('st').click()"); time.sleep(3); shot('13-sideways-playing')
check('still the same page after turning', p.js('NoteAdventure.prog.gems') == gems)
sh('input keyevent KEYCODE_BACK'); time.sleep(.8); sh('input keyevent KEYCODE_BACK'); time.sleep(.8)
sh('settings put system user_rotation 0'); time.sleep(2)
check('back at the menu', p.js("!document.getElementById('home').hidden"))
sh('input keyevent KEYCODE_BACK'); time.sleep(2)
top = sh("dumpsys activity activities | grep -E 'mResumedActivity|topResumedActivity|ResumedActivity' | head -2")
check('Back at the menu closes the app', PKG not in top, top)
for e in p.errors: out('page error:', e)
check('no errors in the page', not p.errors)
sh(f'am force-stop {PKG}'); time.sleep(1); launch(); time.sleep(5); p = Page()
check('progress is kept', p.js('NoteAdventure.prog.gems') == gems, gems); shot('14-opened-again')

crash = sh("logcat -d -b crash | tail -30"); lc = sh("logcat -d | grep -E 'NoteAdventure|chromium|AndroidRuntime' | tail -60")
open(f'{OUT}/logcat.txt', 'w').write(crash + '\n-----\n' + lc)
check('no crash', PKG not in crash)
out('RESULT', 'FAILED ' + ', '.join(bad) if bad else 'OK')
sys.exit(1 if bad else 0)
