let modInfo = {
	name: "The Minecraft Tree",
	id: "the-minecraft-tree-brandon",
	author: "Doomsday690",
	pointsName: "XP",
	modFiles: ["layers.js", "tree.js"],

	discordName: "",
	discordLink: "",
	initialStartPoints: new Decimal (10),
	offlineLimit: 1,
}

let VERSION = {
	num: "1.0",
	name: "Survival Release",
}

let changelog = `<h1>Changelog:</h1><br>
	<h3>v1.0</h3><br>
		- Added Mobs Killed, Food Eaten, and Nights Passed.<br>
		- Added Kill the Warden and Slay the Ender Dragon challenges.<br>
		- Endgame: 1e76 XP.`

let winText = `Congratulations! You reached 10^76 XP and beaten The Minecraft Tree!`

var doNotCallTheseFunctionsEveryTick = ["blowUpEverything"]

function getStartPoints(){
    return new Decimal(modInfo.initialStartPoints)
}

function canGenPoints(){
	return true
}

function getPointGen() {
	if(!canGenPoints())
		return new Decimal(0)

	let gain = new Decimal(1)
	if (hasUpgrade('MK', 11)) gain = gain.times(3)
	if (hasUpgrade('MK', 12)) gain = gain.times(upgradeEffect('MK', 12))
	if (hasUpgrade('FE', 12)) gain = gain.times(100)
	if (hasUpgrade('NP', 12)) gain = gain.times(upgradeEffect('NP', 12))
	if (hasChallenge('NP', 11)) gain = gain.times(1e15)

	if (inChallenge('MK', 11)) gain = gain.pow(0.4)
	if (inChallenge('NP', 11)) gain = gain.pow(0.25)
	return gain
}

function addedPlayerData() { return {
}}

var displayThings = [
	"Endgame: 1e76 XP"
]

function isEndgame() {
	return player.points.gte(new Decimal("1e76"))
}

var backgroundStyle = {

}

function maxTickLength() {
	return(3600)
}

function fixOldSave(oldVersion){
}
