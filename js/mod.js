let modInfo = {
	name: "The Minecraft Tree",
	id: "the-minecraft-tree-v2",
	author: "Doomsday690",
	pointsName: "XP",
	modFiles: ["layers.js", "tree.js"],

	discordName: "",
	discordLink: "",
	initialStartPoints: new Decimal (10),
	offlineLimit: 1,
}

let VERSION = {
	num: "2.2",
	name: "The 6-Layer Expansion",
}

let changelog = `<h1>Changelog:</h1><br>
	<h3>v2.2</h3><br>
		- Added live digit-to-height conversion display (1 digit = 1 cm).<br><br>
	<h3>v2.1</h3><br>
		- Fixed startup crash and polished Minecraft theme.<br>
		- Added extra challenge XP rewards.<br><br>
	<h3>v2.0</h3><br>
		- Expanded to 6 total layers.<br>
		- Rebalanced Food Eaten so progression feels smoother.<br>
		- Raised Endgame to 1.00 Mi (10^3,003) XP.<br><br>
	<h3>v1.0</h3><br>
		- Added Mobs Killed, Food Eaten, and Nights Passed.<br>
		- Added Kill the Warden and Slay the Ender Dragon challenges.<br>
		- Endgame: 1e76 XP.`

let winText = `Congratulations! You reached 1.00 Mi (10^3,003) XP and mastered The Minecraft Tree!`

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
	if (player.MK && hasUpgrade('MK', 11)) gain = gain.times(3)
	if (player.MK && hasUpgrade('MK', 12)) gain = gain.times(upgradeEffect('MK', 12))
	if (player.MK && hasChallenge('MK', 11)) gain = gain.times(5)
	if (player.FE && hasUpgrade('FE', 12)) gain = gain.times(15)
	if (player.NP && hasUpgrade('NP', 12)) gain = gain.times(upgradeEffect('NP', 12))
	if (player.NP && hasChallenge('NP', 11)) gain = gain.times(1e15)

	if (player.L4 && hasUpgrade('L4', 11)) gain = gain.times(upgradeEffect('L4', 11))
	if (player.L5 && hasUpgrade('L5', 11)) gain = gain.times(upgradeEffect('L5', 11))
	if (player.L5 && hasChallenge('L5', 11)) gain = gain.times(1e25)
	if (player.L6 && hasUpgrade('L6', 11)) gain = gain.pow(upgradeEffect('L6', 11))

	if (player.MK && inChallenge('MK', 11)) gain = gain.pow(0.4)
	if (player.NP && inChallenge('NP', 11)) gain = gain.pow(0.25)
	return gain
}

function addedPlayerData() { return {
}}

function getHeightText() {
	let cm = player.points.lt(1) ? new Decimal(1) : new Decimal(player.points.log10()).floor().add(1)
	let digitLabel = " (" + commaFormat(cm, 0) + (cm.eq(1) ? " digit)" : " digits)")
	if (cm.lt(100)) return format(cm) + " centimeters tall" + digitLabel
	let meters = cm.div(100)
	if (meters.lt(1000)) return format(meters) + " meters tall" + digitLabel
	let km = meters.div(1000)
	return format(km) + " kilometers tall" + digitLabel
}

var displayThings = [
	"Endgame: 1.00 Mi (10^3,003) XP",
	function() { return "This current number of XP equals: " + getHeightText() }
]

function isEndgame() {
	return player.points.gte(new Decimal("1e3003"))
}

var backgroundStyle = {

}

function maxTickLength() {
	return(3600)
}

function fixOldSave(oldVersion){
}
