import fs from "fs";
import chalk from "chalk";
import crypto from "crypto";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);

/*
 * Create By MΛNZΛDΞV
 * Follow https://github.com/manzaDevloper2
 * Whatsapp : https://whatsapp.com/channel/0029VaWOkNm7DAWtkvkJBK43
 */

//───────────────< GLOBAL SETTINGS >───────────────\\

global.owner = ["6281333266847","6283169966527"]; // ['628','628'] 2 owner atau lebih
global.author = "MΛNZΛDΞV";
global.botname = "MΛNZΛ BOT";
global.stickerAuthor = "MΛNZΛ_DΞV"; // khusus watermark di pojok sticker
global.packname = "Bot WhatsApp";
global.timezone = "Asia/Makassar"; // Ganti pakai command .settimezone
global.locale = "en"; // Ganti pakai command .setlocale
global.listprefix = ["+","!","."];
global.defaultAdminKey = crypto.randomBytes(32).toString("hex");

global.pairing_code = true;
global.number_bot = ""; // Kalo pake panel bisa masukin nomer di sini, jika belum ambil session. Format : '628xx'

global.dns_use = "custom"; // custom / default
global.database = {
	path: "manzasesi", // url mongodb / mysql / postgres / folder name local session 'manzasesi'
	options: {
		store: true, // jika true ikut path yang diatas. jika false, otomatis local. jika { path: 'url_or_name.json' } menjadi terpisah
		database: true, // jika true ikut path yang diatas. jika false, otomatis local. jika { path: 'url_or_name.json' } menjadi terpisah
	},
};

global.menuImage = "";

global.fake = {
	anonim: "https://telegra.ph/file/95670d63378f7f4210f03.png",
	thumbnailUrl: "https://telegra.ph/file/fe4843a1261fc414542c4.jpg",
	thumbnail: fs.readFileSync("./src/media/bot.jpeg"),
	thumbnail2: fs.readFileSync("./src/media/bot.jpg"),
	docs: fs.readFileSync("./src/media/fake.pdf"),
	listfakedocs: ["application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", "application/vnd.openxmlformats-officedocument.presentationml.presentation", "application/vnd.openxmlformats-officedocument.wordprocessingml.document", "application/pdf"],
};

global.my = {
	yt: "",
	gh: "https://github.com/manzaDevloper2",
	gc: "https://chat.whatsapp.com/EXfAJxG9j17DWf7nWXmFmH?s=cl&p=a&iam=2",
	ch: "120363409351232610@newsletter",
	ig: "https://www.instagram.com/komang_pradny?dmpr=MTM3bTk1emVsMnJ6YQ==",
	tiktok: "https://www.tiktok.com/@its_manzadev",
	telegram: "https://t.me/MANZADEVVIP",
	bio: "https://manzabioku.vercel.app"
};

global.donasi = {
	link: "https://manzabioku.vercel.app/bayar.html?b=1",
	dana_ovo_gopay: "6281333266847",
};

global.limit = {
	free: 20,
	premium: 999,
	vip: 900,
};

global.money = {
	free: 10000,
	premium: 1000000,
	vip: 10000000,
};

global.mess = {
	key: "Apikey limit! Silahkan Upgrade: https://sock.biz.id",
	owner: "Khusus Owner!",
	admin: "Khusus Admin!",
	botAdmin: "Bot harus Admin!",
	onWa: "Nomor tersebut tidak terdaftar di WhatsApp!",
	group: "Khusus Grup!",
	private: "Khusus Private Chat!",
	quoted: "Reply pesannya!",
	limit: "Limit habis!",
	prem: "Khusus Premium!",
	text: "Masukkan teksnya!",
	media: "Kirim medianya!",
	wait: "Proses...",
	fail: "Gagal!",
	error: "Error!",
	done: "Selesai!"
};

global.APIs = {
	utama: "https://naze.dev/api/v1",
	neosantara: "https://api.neosantara.xyz/v1",
};
global.APIKeys = {
	"https://naze.dev/api/v1": "nz_live_289611aa250420667a30e01289f95170",
	"https://api.neosantara.xyz/v1": "API_KEY_NEOSANTARA_AI",
};

// Lainnya
global.jadwalSholat = {
	Subuh: "04:30",
	Dzuhur: "12:06",
	Ashar: "15:21",
	Maghrib: "18:08",
	Isya: "19:00",
};

global.listv = ["•", "●", "■", "✿", "▲", "➩", "➢", "➣", "➤", "✦", "✧", "△", "❀", "○", "□", "♤", "♡", "◇", "♧", "々", "〆"];
global.badWords = ["dongo","konsol","p"]; // input kata-kata toxic yg lain. ex: ['dongo','dongonya']
global.chatLength = 200;

fs.watchFile(__filename, async () => {
	fs.unwatchFile(__filename);
	console.log(chalk.yellowBright(`[UPDATE] ${__filename}`));
	await import(`${import.meta.url}?update=${Date.now()}`);
});
