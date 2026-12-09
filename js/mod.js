let modInfo = {
    name: "The Cosmic Forge",
    id: "cosmic-forge-v1",
    author: "Brandon",
    pointsName: "Stardust",
    modFiles: ["layers.js", "tree.js"],
    discordName: "",
    discordLink: "",
    initialStartPoints: new Decimal(10),
    offlineLimit: 1,
}

let VERSION = {
    num: "1.0",
    name: "First Spark",
}

let changelog = `<h1>Changelog:</h1><br>
    <h3>v1.0</h3><br>
        - Added Nebulae, Stars, and Black Holes.<br>
        - Endgame: 1.00 Ce Stardust.`

let winText = `Congratulations! You forged 1.00 Ce Stardust and completed The Cosmic Forge!`

var doNotCallTheseFunctionsEveryTick = ["blowUpEverything"]

const ENDGAME_STARDUST = new Decimal("1e303")

function getStartPoints() {
    return new Decimal(modInfo.initialStartPoints)
}

function canGenPoints() {
    return true
}

function getPointGen() {
    if (!canGenPoints()) return new Decimal(0)

    let gain = new Decimal(1)

    // Layer 1: Nebulae (n)
    if (hasUpgrade('n', 11)) gain = gain.times(3)
    if (hasUpgrade('n', 12)) gain = gain.times(upgradeEffect('n', 12))
    if (hasUpgrade('n', 13)) gain = gain.times(10)
    if (hasUpgrade('n', 14)) gain = gain.pow(1.08)
    if (inChallenge('n', 11)) gain = gain.pow(0.5)
    if (hasChallenge('n', 11)) gain = gain.times(100)

    // Layer 2: Stars (s)
    if (player.s && player.s.unlocked) gain = gain.times(tmp.s.effect)
    if (hasUpgrade('s', 11)) gain = gain.times(upgradeEffect('s', 11))
    if (inChallenge('s', 11)) gain = gain.div(1e12).max(1)
    if (hasChallenge('s', 11)) gain = gain.pow(1.12)

    // Layer 3: Black Holes (h)
    if (player.h && player.h.unlocked) gain = gain.times(tmp.h.effect)
    if (hasUpgrade('h', 11)) gain = gain.times(1e25)
    if (inChallenge('h', 11)) gain = gain.pow(0.25)
    if (hasChallenge('h', 11)) gain = gain.pow(1.15)

    return gain
}

function addedPlayerData() {
    return {}
}

var displayThings = [
    function() { return "Endgame: " + format(ENDGAME_STARDUST) + " Stardust" }
]

function isEndgame() {
    return player.points.gte(ENDGAME_STARDUST)
}

var backgroundStyle = {}

function maxTickLength() {
    return 3600
}

function fixOldSave(oldVersion) {}
