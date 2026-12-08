let modInfo = {
	name: "The Galactic Tree",
	id: "the-galactic-tree-v1",
	author: "Doomsday690",
	pointsName: "Starlight",
	modFiles: ["layers.js", "tree.js"],

	discordName: "",
	discordLink: "",
	initialStartPoints: new Decimal (10),
	offlineLimit: 1,
}

let VERSION = {
	num: "1.0",
	name: "Cosmic Genesis",
}

let changelog = `<h1>Changelog:</h1><br>
	<h3>v1.0</h3><br>
		- Launched The Galactic Tree with 6 cosmic layers (ST, PL, GX, CL, UN, MV).<br>
		- Added 12 Achievements and 3 Cosmic Challenges.<br>
		- Continuous Standard notation up to 1.00 Ast' Starlight!`

let winText = `Congratulations! You reached 1.00 Ast' Starlight and mastered The Galactic Tree!`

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
	if (player.ST && hasUpgrade('ST', 11)) gain = gain.times(3)
	if (player.ST && hasUpgrade('ST', 12)) gain = gain.times(upgradeEffect('ST', 12))
	if (player.ST && hasUpgrade('ST', 14)) gain = gain.pow(1.15)
	if (player.ST && hasChallenge('ST', 11)) gain = gain.times(10)

	if (player.PL && hasUpgrade('PL', 12)) gain = gain.times(25)
	if (player.PL && hasUpgrade('PL', 13)) gain = gain.times(upgradeEffect('PL', 13))

	if (player.GX && hasUpgrade('GX', 12)) gain = gain.times(upgradeEffect('GX', 12))
	if (player.GX && hasChallenge('GX', 11)) gain = gain.times(1e18)

	if (player.CL && hasUpgrade('CL', 11)) gain = gain.times(upgradeEffect('CL', 11))
	if (player.UN && hasUpgrade('UN', 11)) gain = gain.times(upgradeEffect('UN', 11))

	if (player.MV && hasUpgrade('MV', 11)) gain = gain.pow(upgradeEffect('MV', 11))
	if (player.MV && hasUpgrade('MV', 12)) gain = Decimal.pow(10, gain.max(10).log10().pow(upgradeEffect('MV', 12)))
	if (player.MV && hasUpgrade('MV', 13)) gain = Decimal.fromComponents(1, Math.min(gain.layer + 1, 20), Math.max(gain.mag, 10))

	if (player.ST && inChallenge('ST', 11)) gain = gain.pow(0.45)
	if (player.GX && inChallenge('GX', 11)) gain = gain.pow(0.3)
	return gain
}

function addedPlayerData() { return {
}}

function getCosmicScaleText() {
	let ly = player.points.lt(1) ? new Decimal(1) : new Decimal(player.points.log10()).floor().add(1)
	let digitLabel = " (" + formatWhole(ly) + (ly.eq(1) ? " digit)" : " digits)")
	if (ly.lt(1000)) return format(ly) + " light-years wide" + digitLabel
	let kly = ly.div(1000)
	if (kly.lt(1000)) return format(kly) + " thousand light-years wide" + digitLabel
	let mly = kly.div(1000)
	if (mly.lt(93000)) return format(mly) + " million light-years wide" + digitLabel
	let universes = mly.div(93000)
	return format(universes) + " observable universes wide" + digitLabel
}

var displayThings = [
	function() { return "Endgame: 1.00 Ast' Starlight" },
	function() { return "Your Starlight spans: " + getCosmicScaleText() }
]

function isEndgame() {
	return player.points.gte(Decimal.fromComponents(1, 3, 3e15))
}

var backgroundStyle = {

}

function maxTickLength() {
	return(3600)
}

function fixOldSave(oldVersion){
}
