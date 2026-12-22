import javax.inject.Inject

plugins {
    id("com.android.application")
}

// The game itself is the web app in the folder above. It is copied into the APK
// as it is, so the app and the web version are always the same game.
abstract class WebFiles : DefaultTask() {
    @get:InputFiles
    @get:PathSensitive(PathSensitivity.RELATIVE)
    abstract val files: ConfigurableFileCollection

    @get:OutputDirectory
    abstract val outputDir: DirectoryProperty

    @get:Inject
    abstract val fs: FileSystemOperations

    @TaskAction
    fun run() {
        fs.sync {
            from(files.asFileTree)
            into(outputDir.dir("www"))
        }
    }
}

val webFiles = tasks.register<WebFiles>("webFiles") {
    files.from(fileTree(rootDir.parentFile) {
        include("index.html", "style.css", "js/**", "fonts/**", "licenses/**", "icons/icon-192.png")
    })
}

android {
    namespace = "io.github.kindar29.noteadventure"
    compileSdk = 36

    defaultConfig {
        applicationId = "io.github.kindar29.noteadventure"
        minSdk = 24
        targetSdk = 36
        // Google Play needs a higher versionCode for every upload.
        versionCode = 3
        versionName = "2.1.0"
    }

    // The permanent key is never in this repository. Set these variables to get
    // signed files. Without them the release files come out unsigned.
    val keyFile = System.getenv("NOTE_KEYSTORE_PATH")
    signingConfigs {
        if (!keyFile.isNullOrEmpty()) {
            create("release") {
                storeFile = file(keyFile)
                storePassword = System.getenv("NOTE_KEYSTORE_PASSWORD")
                keyAlias = System.getenv("NOTE_KEY_ALIAS")
                keyPassword = System.getenv("NOTE_KEYSTORE_PASSWORD")
            }
        }
    }

    buildTypes {
        release {
            isMinifyEnabled = false
            if (!keyFile.isNullOrEmpty()) signingConfig = signingConfigs.getByName("release")
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    lint {
        abortOnError = true
        warningsAsErrors = false
        disable += setOf("GradleDependency", "AndroidGradlePluginVersion", "OldTargetApi")
    }

    dependenciesInfo {
        includeInApk = false
        includeInBundle = false
    }
}

androidComponents {
    onVariants { variant ->
        variant.sources.assets?.addGeneratedSourceDirectory(webFiles, WebFiles::outputDir)
    }
}
