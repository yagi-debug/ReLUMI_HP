const ftp = require("basic-ftp");
const path = require("path");

async function deploy() {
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
        await client.access({
            host: "sv16680.xserver.jp",
            user: "hp@hp.relumi.jp",
            password: "123456xs",
            secure: false,
        });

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

    } catch (err) {
        console.error("FTP Error:", err.message);
        process.exit(1);
    } finally {
        client.close();
    }
}

deploy();
