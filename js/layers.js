// LAYER 1: NEBULAE (Row 0)
addLayer("n", {
    name: "nebulae",
    symbol: "N",
    position: 0,
    startData() {
        return {
            unlocked: true,
            points: new Decimal(0),
        }
    },
    color: "#38BDF8",
    requires: new Decimal(10),
    resource: "nebulae",
    baseResource: "Stardust",
    baseAmount() { return player.points },
    type: "normal",
    exponent: 0.5,
    gainMult() {
        let mult = new Decimal(1)
        if (hasUpgrade('n', 13)) mult = mult.times(upgradeEffect('n', 13))
        if (hasUpgrade('s', 12)) mult = mult.times(1e5)
        if (hasUpgrade('h', 12)) mult = mult.times(1e25)
        return mult
    },
    gainExp() {
        return new Decimal(1)
    },
    row: 0,
    hotkeys: [
        { key: "n", description: "N: Condense Stardust into Nebulae", onPress() { if (canReset(this.layer)) doReset(this.layer) } },
    ],
    layerShown() { return true },
    passiveGeneration() {
        return hasUpgrade('s', 13) ? 1 : 0
    },
    upgrades: {
        11: {
            title: "Cosmic Dust",
            description: "Triple your Stardust generation.",
            cost: new Decimal(1),
        },
        12: {
            title: "Nebula Density",
            description: "Boost Stardust based on unspent Nebulae.",
            cost: new Decimal(5),
            effect() {
                return player[this.layer].points.add(1).pow(0.65)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + "x" },
        },
        13: {
            title: "Gas Cloud",
            description: "Boost Stardust by 10x and Nebula gain based on Stardust.",
            cost: new Decimal(25),
            effect() {
                return player.points.add(1).log10().add(1).pow(1.5)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + "x" },
        },
        14: {
            title: "Stellar Ignition",
            description: "Raise Stardust gain to ^1.08.",
            cost: new Decimal(200),
        },
    },
    challenges: {
        11: {
            name: "Cold Void",
            challengeDescription: "Stardust gain is raised to ^0.5.",
            goalDescription: "25.00 K Stardust",
            canComplete() { return player.points.gte(25000) },
            rewardDescription: "Multiply Stardust gain by 100x.",
        },
    },
})

// LAYER 2: STARS (Row 1)
addLayer("s", {
    name: "stars",
    symbol: "S",
    position: 0,
    startData() {
        return {
            unlocked: false,
            points: new Decimal(0),
        }
    },
    color: "#FACC15",
    requires: new Decimal(1e8),
    resource: "stars",
    baseResource: "Stardust",
    baseAmount() { return player.points },
    type: "static",
    exponent: 1.3,
    base: 50,
    branches: ["n"],
    effect() {
        return Decimal.pow(12, player[this.layer].points.pow(1.2))
    },
    effectDescription() {
        return "multiplying Stardust gain by " + format(tmp[this.layer].effect) + "x"
    },
    gainMult() {
        let mult = new Decimal(1)
        if (hasUpgrade('h', 12)) mult = mult.div(1e12)
        return mult
    },
    gainExp() {
        return new Decimal(1)
    },
    row: 1,
    hotkeys: [
        { key: "s", description: "S: Forge Stars", onPress() { if (canReset(this.layer)) doReset(this.layer) } },
    ],
    layerShown() { return player.n.unlocked || player.s.unlocked },
    upgrades: {
        11: {
            title: "Solar Flare",
            description: "Boost Stardust based on total Stars.",
            cost: new Decimal(2),
            effect() {
                return Decimal.pow(40, player[this.layer].points)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + "x" },
        },
        12: {
            title: "Supernova",
            description: "Multiply Nebula gain by 100.00 K.",
            cost: new Decimal(5),
        },
        13: {
            title: "Stellar Nursery",
            description: "Generate 100% of Nebulae per second.",
            cost: new Decimal(9),
        },
    },
    challenges: {
        11: {
            name: "Red Dwarf",
            challengeDescription: "Stardust gain is divided by 1.00 T.",
            goalDescription: "1.00 Sp Stardust",
            canComplete() { return player.points.gte(1e24) },
            rewardDescription: "Raise Stardust gain to ^1.12.",
        },
    },
})

// LAYER 3: BLACK HOLES (Row 2)
addLayer("h", {
    name: "black holes",
    symbol: "H",
    position: 0,
    startData() {
        return {
            unlocked: false,
            points: new Decimal(0),
        }
    },
    color: "#C084FC",
    requires: new Decimal("1e75"),
    resource: "black holes",
    baseResource: "Stardust",
    baseAmount() { return player.points },
    type: "normal",
    exponent: 0.15,
    branches: ["s"],
    effect() {
        return player[this.layer].points.add(1).pow(18)
    },
    effectDescription() {
        return "multiplying Stardust gain by " + format(tmp[this.layer].effect) + "x"
    },
    gainMult() {
        let mult = new Decimal(1)
        if (hasUpgrade('h', 13)) mult = mult.times(upgradeEffect('h', 13))
        return mult
    },
    gainExp() {
        return new Decimal(1)
    },
    row: 2,
    hotkeys: [
        { key: "h", description: "H: Collapse Stars into Black Holes", onPress() { if (canReset(this.layer)) doReset(this.layer) } },
    ],
    layerShown() { return player.s.unlocked || player.h.unlocked },
    upgrades: {
        11: {
            title: "Event Horizon",
            description: "Multiply Stardust gain by 10.00 Sp.",
            cost: new Decimal(1),
        },
        12: {
            title: "Hawking Radiation",
            description: "Multiply Nebulae by 10.00 Sp and reduce Star cost.",
            cost: new Decimal(40),
        },
        13: {
            title: "Singularity Core",
            description: "Boost Black Hole gain based on Stardust.",
            cost: new Decimal(5000),
            effect() {
                return player.points.add(1).log10().add(1).pow(2.5)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + "x" },
        },
    },
    challenges: {
        11: {
            name: "Zero Escape",
            challengeDescription: "Stardust gain is raised to ^0.25.",
            goalDescription: "1.00 NoNg Stardust",
            canComplete() { return player.points.gte("1e270") },
            rewardDescription: "Raise Stardust gain to ^1.15 to reach 1.00 Ce Stardust!",
        },
    },
})
