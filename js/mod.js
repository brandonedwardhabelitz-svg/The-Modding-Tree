let modInfo = {
    name: "The Coin Tree",
    id: "coin-tree-standard-4layers",
    author: "YourName",
    pointsName: "Coins",
    modFiles: ["layers.js", "tree.js"],
    discordName: "",
    discordLink: "",
    initialStartPoints: new Decimal(10),
    offlineLimit: 1,
}

let VERSION = {
    num: "1.1",
    name: "Automation Update",
}

let changelog = `<h1>Changelog:</h1><br>
    <h3>v1.1</h3><br>
        - Added Layer 4: Automation (3 milestones, 10 upgrades).<br>
        - Added full automation for Prestige, Boosters, and Galaxies.<br>
        - New Endgame: 1.00 Mi Coins.<br>
    <h3>v1.0</h3><br>
        - Added 3 layers and 3 challenges.<br>
        - Endgame: 10 QaVgCe Coins.`

let winText = `Congratulations! You reached 1.00 Mi Coins and beat the game!`

var doNotCallTheseFunctionsEveryTick = ["blowUpEverything"]

const ENDGAME_COINS = new Decimal("1e3003")

function getStartPoints() {
    return new Decimal(modInfo.initialStartPoints)
}

function canGenPoints() {
    return true
}

function getPointGen() {
    if (!canGenPoints()) return new Decimal(0)

    let gain = new Decimal(1)

    // Layer 1 (p) Upgrades
    if (hasUpgrade('p', 11)) gain = gain.times(3)
    if (hasUpgrade('p', 12)) gain = gain.times(upgradeEffect('p', 12))
    if (hasUpgrade('p', 13)) gain = gain.times(10)
    if (hasUpgrade('p', 14)) gain = gain.times(upgradeEffect('p', 14))
    if (hasUpgrade('p', 15)) gain = gain.pow(1.08)

    // Layer 1 Challenge Penalty & Reward
    if (inChallenge('p', 11)) gain = gain.pow(0.5)
    if (hasChallenge('p', 11)) gain = gain.times(100)

    // Layer 2 (b) Boosts & Challenge
    if (player.b && player.b.unlocked) gain = gain.times(tmp.b.effect)
    if (hasUpgrade('b', 11)) gain = gain.times(upgradeEffect('b', 11))
    if (inChallenge('b', 11)) gain = gain.div(1e15).max(1)
    if (hasChallenge('b', 11)) gain = gain.pow(1.1)

    // Layer 3 (g) Boosts & Challenge
    if (player.g && player.g.unlocked) gain = gain.times(tmp.g.effect)
    if (hasUpgrade('g', 11)) gain = gain.times(1e25)
    if (inChallenge('g', 11)) gain = gain.pow(0.25)
    if (hasChallenge('g', 11)) gain = gain.pow(1.15)

    // Layer 4 (a) Boosts & Upgrades
    if (player.a && player.a.unlocked) gain = gain.times(tmp.a.effect)
    if (hasUpgrade('a', 11)) gain = gain.times("1e390")
    if (hasUpgrade('a', 12)) gain = gain.times(upgradeEffect('a', 12))
    if (hasUpgrade('a', 14)) gain = gain.pow(1.12)
    if (hasUpgrade('a', 15)) gain = gain.times(upgradeEffect('a', 15))
    if (hasUpgrade('a', 22)) gain = gain.pow(1.20)
    if (hasUpgrade('a', 25)) gain = gain.pow(1.35)

    return gain
}

function addedPlayerData() {
    return {}
}

var displayThings = [
    function() { return "Endgame: " + format(ENDGAME_COINS) + " Coins" }
]

function isEndgame() {
    return player.points.gte(ENDGAME_COINS)
}

var backgroundStyle = {}

function maxTickLength() {
    return 3600
}

function fixOldSave(oldVersion) {}
