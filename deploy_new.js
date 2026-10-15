const path = require("path");

function getFtpConfig(env = process.env) {
    // Load the existing private FTP environment before invoking this script.
    // Do not embed credentials, or fall back to another site's FTP_PASS.
    const names = ["FTP_HOST", "FTP_USER", "FTP_PASS_RELUMI"];
    const missing = names.filter(name => typeof env[name] !== "string" || !env[name].trim());
    if (missing.length) throw new Error(`Missing FTP environment: ${missing.join(", ")}`);
    return {
        host: env.FTP_HOST,
        user: env.FTP_USER,
        password: env.FTP_PASS_RELUMI,
        secure: false,
    };
}

async function deploy({ env = process.env } = {}) {
    const config = getFtpConfig(env); // Validate before loading/creating any network client.
    const ftp = require("basic-ftp");
    const client = new ftp.Client();
    client.ftp.verbose = false;

    const files = [
        "index_new.html",
        "concept_new.html",
        "menu_new.html",
        "first_visit_new.html",
        "voice_new.html",
        "faq_new.html",
    ];

    try {
        await client.access(config);

        console.log("Connected to FTP server");

        for (const file of files) {
            const localFile = path.join(__dirname, file);
            console.log(`Uploading: ${file}...`);
            await client.uploadFrom(localFile, `/${file}`);
            console.log(`  -> Done: ${file}`);
        }

        // Verify all files
        const list = await client.list("/");
        console.log("\n=== Verification ===");
        for (const file of files) {
            const found = list.find(f => f.name === file);
            if (found) {
                console.log(`OK: ${file} (${found.size} bytes)`);
            } else {
                console.log(`MISSING: ${file}`);
            }
        }

    } catch {
        // Server/library errors can contain connection details; never print them.
        throw new Error("FTP deployment failed. Connection details were not logged.");
    } finally {
        try {
            client.close();
        } catch {
            throw new Error("FTP deployment failed. Connection details were not logged.");
        }
    }
}

module.exports = { getFtpConfig, deploy };

if (require.main === module) {
    deploy().catch(() => {
        console.error("FTP deployment failed. Check FTP_HOST, FTP_USER and FTP_PASS_RELUMI.");
        process.exitCode = 1;
    });
}
