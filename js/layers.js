// LAYER 1: PRESTIGE (Row 0)
addLayer("p", {
    name: "prestige",
    symbol: "P",
    position: 0,
    startData() {
        return {
            unlocked: true,
            points: new Decimal(0),
        }
    },
    color: "#4BDC13",
    requires: new Decimal(10),
    resource: "prestige points",
    baseResource: "Coins",
    baseAmount() { return player.points },
    type: "normal",
    exponent: 0.5,
    gainMult() {
        let mult = new Decimal(1)
        if (hasUpgrade('p', 13)) mult = mult.times(upgradeEffect('p', 13))
        if (hasUpgrade('p', 14)) mult = mult.times(5)
        if (hasUpgrade('b', 12)) mult = mult.times(1e6)
        if (hasUpgrade('g', 12)) mult = mult.times(1e30)
        return mult
    },
    gainExp() {
        return new Decimal(1)
    },
    row: 0,
    hotkeys: [
        { key: "p", description: "P: Reset for prestige points", onPress() { if (canReset(this.layer)) doReset(this.layer) } },
    ],
    layerShown() { return true },
    passiveGeneration() {
        return (hasUpgrade('b', 13) || hasMilestone('a', 0)) ? 1 : 0
    },
    autoUpgrade() {
        return hasMilestone('a', 0)
    },
    doReset(resettingLayer) {
        let keep = []
        if (hasMilestone('a', 2)) keep.push("challenges")
        if (layers[resettingLayer].row > this.row) layerDataReset("p", keep)
    },
    upgrades: {
        11: {
            title: "Coin Doubler+",
            description: "Triple your Coin gain.",
            cost: new Decimal(1),
        },
        12: {
            title: "Prestige Synergy",
            description: "Boost Coins based on unspent prestige points.",
            cost: new Decimal(5),
            effect() {
                return player[this.layer].points.add(1).pow(0.6)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + "x" },
        },
        13: {
            title: "Self-Booster",
            description: "Boost Coins by 10x and prestige points based on Coins.",
            cost: new Decimal(25),
            effect() {
                return player.points.add(1).log10().add(1).pow(1.5)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + "x" },
        },
        14: {
            title: "Coin Momentum",
            description: "Boost Coins based on your current Coins, and multiply prestige points by 5x.",
            cost: new Decimal(150),
            effect() {
                return player.points.add(1).pow(0.15)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + "x" },
        },
        15: {
            title: "Golden Exponent",
            description: "Raise Coin gain to ^1.08 to reach Boosters much faster.",
            cost: new Decimal(1500),
        },
    },
    challenges: {
        11: {
            name: "Sluggish Mint",
            challengeDescription: "Coin gain is raised to ^0.5.",
            goalDescription: "25.00 K Coins",
            canComplete() { return player.points.gte(25000) },
            rewardDescription: "Multiply Coin gain by 100x.",
        },
    },
})

// LAYER 2: BOOSTERS (Row 1)
addLayer("b", {
    name: "boosters",
    symbol: "B",
    position: 0,
    startData() {
        return {
            unlocked: false,
            points: new Decimal(0),
        }
    },
    color: "#3B82F6",
    requires: new Decimal(1e9),
    resource: "boosters",
    baseResource: "Coins",
    baseAmount() { return player.points },
    type: "static",
    exponent: 1.35,
    base: 100,
    branches: ["p"],
    effect() {
        return Decimal.pow(10, player[this.layer].points.pow(1.2))
    },
    effectDescription() {
        return "multiplying Coin gain by " + format(tmp[this.layer].effect) + "x"
    },
    gainMult() {
        let mult = new Decimal(1)
        if (hasUpgrade('g', 12)) mult = mult.div(1e15)
        return mult
    },
    gainExp() {
        return new Decimal(1)
    },
    row: 1,
    hotkeys: [
        { key: "b", description: "B: Reset for boosters", onPress() { if (canReset(this.layer)) doReset(this.layer) } },
    ],
    layerShown() { return player.p.unlocked || player.b.unlocked },
    autoPrestige() {
        return hasMilestone('a', 1)
    },
    resetsNothing() {
        return hasMilestone('a', 1)
    },
    autoUpgrade() {
        return hasMilestone('a', 0)
    },
    update(diff) {
        if (hasMilestone('a', 1) && player.b.unlocked) {
            player.b.points = player.b.points.add(new Decimal(1).times(diff))
        }
    },
    doReset(resettingLayer) {
        let keep = []
        if (hasMilestone('a', 2)) keep.push("challenges")
        if (layers[resettingLayer].row > this.row) layerDataReset("b", keep)
    },
    upgrades: {
        11: {
            title: "Booster Power",
            description: "Boost Coins based on total boosters.",
            cost: new Decimal(2),
            effect() {
                return Decimal.pow(50, player[this.layer].points)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + "x" },
        },
        12: {
            title: "Prestige Surge",
            description: "Multiply prestige point gain by 1.00 M.",
            cost: new Decimal(5),
        },
        13: {
            title: "Auto-Prestige",
            description: "Generate 100% of prestige points per second.",
            cost: new Decimal(10),
        },
    },
    challenges: {
        11: {
            name: "Taxation",
            challengeDescription: "Coin gain is divided by 1.00 Qa.",
            goalDescription: "1.00 Oc Coins",
            canComplete() { return player.points.gte(1e27) },
            rewardDescription: "Raise Coin gain to ^1.1.",
        },
    },
})
// LAYER 3: GALAXIES (Row 2)
addLayer("g", {
    name: "galaxies",
    symbol: "G",
    position: 0,
    startData() {
        return {
            unlocked: false,
            points: new Decimal(0),
        }
    },
    color: "#A855F7",
    requires: new Decimal("1e90"),
    resource: "galaxies",
    baseResource: "Coins",
    baseAmount() { return player.points },
    type: "normal",
    exponent: 0.15,
    branches: ["b"],
    effect() {
        return player[this.layer].points.add(1).pow(18)
    },
    effectDescription() {
        return "multiplying Coin gain by " + format(tmp[this.layer].effect) + "x"
    },
    gainMult() {
        let mult = new Decimal(1)
        if (hasUpgrade('g', 13)) mult = mult.times(upgradeEffect('g', 13))
        return mult
    },
    gainExp() {
        return new Decimal(1)
    },
    row: 2,
    hotkeys: [
        { key: "g", description: "G: Reset for galaxies", onPress() { if (canReset(this.layer)) doReset(this.layer) } },
    ],
    layerShown() { return player.b.unlocked || player.g.unlocked },
    passiveGeneration() {
        return hasMilestone('a', 2) ? 1 : 0
    },
    autoUpgrade() {
        return hasMilestone('a', 0)
    },
    doReset(resettingLayer) {
        let keep = []
        if (hasMilestone('a', 2)) keep.push("challenges")
        if (layers[resettingLayer].row > this.row) layerDataReset("g", keep)
    },
    upgrades: {
        11: {
            title: "Cosmic Mint",
            description: "Multiply Coin gain by 10.00 Sp.",
            cost: new Decimal(1),
        },
        12: {
            title: "Hyper Acceleration",
            description: "Multiply prestige points by 1.00 No and reduce booster cost.",
            cost: new Decimal(50),
        },
        13: {
            title: "Endgame Push",
            description: "Boost galaxy gain based on Coins.",
            cost: new Decimal(1e4),
            effect() {
                return player.points.add(1).log10().add(1).pow(2.5)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + "x" },
        },
    },
    challenges: {
        11: {
            name: "Singularity",
            challengeDescription: "Coin gain is raised to ^0.25.",
            goalDescription: "1.00 TCe Coins",
            canComplete() { return player.points.gte("1e312") },
            rewardDescription: "Raise Coin gain to ^1.15 to reach 10 QaVgCe!",
        },
    },
})

// LAYER 4: AUTOMATION (Row 3)
addLayer("a", {
    name: "automation",
    symbol: "A",
    position: 0,
    startData() {
        return {
            unlocked: false,
            points: new Decimal(0),
        }
    },
    color: "#F59E0B",
    requires: new Decimal("1e376"),
    resource: "automators",
    baseResource: "Coins",
    baseAmount() { return player.points },
    type: "normal",
    exponent: 0.05,
    branches: ["g"],
    effect() {
        return player[this.layer].points.add(1).pow(40)
    },
    effectDescription() {
        return "multiplying Coin gain by " + format(tmp[this.layer].effect) + "x"
    },
    gainMult() {
        let mult = new Decimal(1)
        if (hasUpgrade('a', 13)) mult = mult.times(upgradeEffect('a', 13))
        if (hasUpgrade('a', 24)) mult = mult.times(upgradeEffect('a', 24))
        return mult
    },
    gainExp() {
        let exp = new Decimal(1)
        if (hasUpgrade('a', 25)) exp = exp.times(1.25)
        return exp
    },
    row: 3,
    hotkeys: [
        { key: "a", description: "A: Reset for automators", onPress() { if (canReset(this.layer)) doReset(this.layer) } },
    ],
    layerShown() { return player.g.unlocked || player.a.unlocked },
    autoUpgrade() { return hasUpgrade('a', 21) },
    passiveGeneration() { return hasUpgrade('a', 23) ? 1 : 0 },
    milestones: {
        0: {
            requirementDescription: "1 Automator",
            effectDescription: "Generate 100% of Prestige Points/sec and auto-buy all Prestige, Booster, and Galaxy upgrades.",
            done() { return player.a.points.gte(1) },
        },
        1: {
            requirementDescription: "3 Automators",
            effectDescription: "Auto-buy Boosters, passively generate +1 Booster/sec, and Booster resets nothing.",
            done() { return player.a.points.gte(3) },
        },
        2: {
            requirementDescription: "10 Automators",
            effectDescription: "Generate 100% of Galaxies per second and keep all Challenge completions on reset.",
            done() { return player.a.points.gte(10) },
        },
    },
    upgrades: {
        11: {
            title: "Overclocked Mint",
            description: "Multiply Coin gain by 1.00 NoVgCe.",
            cost: new Decimal(1),
        },
        12: {
            title: "Self-Sustaining Loop",
            description: "Boost Coins based on total Automators.",
            cost: new Decimal(2),
            effect() {
                return player.a.points.add(1).pow(65)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + "x" },
        },
        13: {
            title: "Factory Replication",
            description: "Boost Automator gain based on Galaxies.",
            cost: new Decimal(5),
            effect() {
                return player.g.points.add(1).pow(0.15)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + "x" },
        },
        14: {
            title: "Exponential Assembly",
            description: "Raise Coin gain to ^1.12.",
            cost: new Decimal(25),
        },
        15: {
            title: "Booster Singularity",
            description: "Boost Coins based on total Boosters.",
            cost: new Decimal(250),
            effect() {
                return Decimal.pow("1e15", player.b.points)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + "x" },
        },
        21: {
            title: "Self-Upgrading Core",
            description: "Automatically purchase Automation upgrades.",
            cost: new Decimal(5000),
        },
        22: {
            title: "Tier-2 Accelerator",
            description: "Raise Coin gain to ^1.20.",
            cost: new Decimal(1e6),
        },
        23: {
            title: "Perpetual Motion",
            description: "Generate 100% of Automators per second.",
            cost: new Decimal(1e10),
        },
        24: {
            title: "Hyper-Inflation",
            description: "Boost Automators based on Coins.",
            cost: new Decimal(1e18),
            effect() {
                return player.points.add(1).log10().add(1).pow(4)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + "x" },
        },
        25: {
            title: "Illion Transcendence",
            description: "Raise Automator gain to ^1.25 and Coin gain to ^1.35.",
            cost: new Decimal(1e35),
        },
    },
})
