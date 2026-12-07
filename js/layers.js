addLayer("MK", {
    name: "mobs killed",
    symbol: "MK",
    position: 0,
    startData() { return {
        unlocked: true,
        points: new Decimal(0),
    }},
    color: "#4CAF50",
    requires: new Decimal(10),
    resource: "mobs killed",
    baseResource: "XP",
    baseAmount() {return player.points},
    type: "normal",
    exponent: 0.5,
    branches: ["FE"],
    gainMult() {
        let mult = new Decimal(1)
        if (hasUpgrade('MK', 13)) mult = mult.times(upgradeEffect('MK', 13))
        if (hasChallenge('MK', 11)) mult = mult.times(100)
        if (hasUpgrade('FE', 11)) mult = mult.times(upgradeEffect('FE', 11))
        if (hasUpgrade('FE', 13)) mult = mult.times(upgradeEffect('FE', 13))
        return mult
    },
    gainExp() {
        let exp = new Decimal(1)
        if (inChallenge('NP', 11)) exp = exp.times(0.5)
        return exp
    },
    row: 0,
    hotkeys: [
        {key: "m", description: "M: Reset for Mobs Killed", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    layerShown(){return true},
    passiveGeneration() {
        return hasMilestone('NP', 0) ? 1 : 0
    },
    doReset(resettingLayer) {
        let keep = []
        if (resettingLayer == "FE" && hasMilestone("FE", 0)) keep.push("upgrades")
        if (resettingLayer == "NP" && hasMilestone("FE", 2)) keep.push("upgrades", "challenges")
        if (layers[resettingLayer].row > this.row) layerDataReset(this.layer, keep)
    },
    upgrades: {
        11: {
            title: "Wooden Sword",
            description: "Triple your XP gain.",
            cost: new Decimal(1),
        },
        12: {
            title: "Iron Sword",
            description: "Mobs Killed boost XP gain.",
            cost: new Decimal(3),
            effect() {
                return player[this.layer].points.add(1).pow(0.6)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
        },
        13: {
            title: "Looting III",
            description: "XP boosts Mobs Killed gain.",
            cost: new Decimal(10),
            effect() {
                return player.points.add(1).pow(0.2)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
        },
    },
    challenges: {
        11: {
            name: "Kill the Warden",
            challengeDescription: "XP gain is raised to ^0.4.",
            goalDescription: "1,000,000 XP",
            rewardDescription: "Multiply Mobs Killed gain by 100x.",
            canComplete() { return player.points.gte(1e6) },
        },
    },
})

addLayer("FE", {
    name: "food eaten",
    symbol: "FE",
    position: 0,
    startData() { return {
        unlocked: false,
        points: new Decimal(0),
    }},
    color: "#FF9800",
    requires: new Decimal(50),
    resource: "food eaten",
    baseResource: "mobs killed",
    baseAmount() {return player.MK.points},
    type: "normal",
    exponent: 0.5,
    branches: ["NP"],
    gainMult() {
        let mult = new Decimal(1)
        if (hasMilestone('FE', 1)) mult = mult.times(10)
        if (hasUpgrade('NP', 11)) mult = mult.times(upgradeEffect('NP', 11))
        return mult
    },
    gainExp() {
        return new Decimal(1)
    },
    row: 1,
    hotkeys: [
        {key: "f", description: "F: Reset for Food Eaten", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    layerShown(){return player.MK.unlocked},
    passiveGeneration() {
        return hasMilestone('NP', 1) ? 1 : 0
    },
    doReset(resettingLayer) {
        let keep = []
        if (resettingLayer == "NP") keep.push("milestones")
        if (layers[resettingLayer].row > this.row) layerDataReset(this.layer, keep)
    },
    milestones: {
        0: {
            requirementDescription: "25 Food Eaten",
            effectDescription: "Keep Mobs Killed upgrades on Food Eaten reset.",
            done() { return player.FE.points.gte(25) }
        },
        1: {
            requirementDescription: "10^10 XP",
            effectDescription: "Multiply Food Eaten gain by 10x.",
            done() { return player.points.gte(1e10) }
        },
        2: {
            requirementDescription: "5 Nights Passed",
            effectDescription: "Keep Mobs Killed upgrades and Kill the Warden completion on Nights Passed reset.",
            done() { return player.NP.points.gte(5) }
        },
    },
    upgrades: {
        11: {
            title: "Cooked Steak",
            description: "Food Eaten boosts Mobs Killed gain.",
            cost: new Decimal(1),
            effect() {
                return player[this.layer].points.add(1).pow(0.75)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
        },
        12: {
            title: "Golden Apple",
            description: "Multiply XP gain by 100x.",
            cost: new Decimal(5),
        },
        13: {
            title: "Enchanted Golden Apple",
            description: "Food Eaten massively boosts Mobs Killed gain.",
            cost: new Decimal(1000),
            effect() {
                return player[this.layer].points.add(1).pow(1.5)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
        },
    },
})

addLayer("NP", {
    name: "nights passed",
    symbol: "NP",
    position: 0,
    startData() { return {
        unlocked: false,
        points: new Decimal(0),
    }},
    color: "#3F51B5",
    requires: new Decimal(25),
    resource: "nights passed",
    baseResource: "food eaten",
    baseAmount() {return player.FE.points},
    type: "normal",
    exponent: 0.5,
    gainMult() {
        return new Decimal(1)
    },
    gainExp() {
        return new Decimal(1)
    },
    row: 2,
    hotkeys: [
        {key: "n", description: "N: Reset for Nights Passed", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    layerShown(){return player.FE.unlocked},
    milestones: {
        0: {
            requirementDescription: "1 Night Passed",
            effectDescription: "Gain 100% of Mobs Killed per second.",
            done() { return player.NP.points.gte(1) }
        },
        1: {
            requirementDescription: "5 Nights Passed",
            effectDescription: "Gain 100% of Food Eaten per second.",
            done() { return player.NP.points.gte(5) }
        },
    },
    upgrades: {
        11: {
            title: "Full Diamond Armor",
            description: "Nights Passed massively boost Food Eaten gain.",
            cost: new Decimal(1),
            effect() {
                return player[this.layer].points.add(1).pow(1.5)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
        },
        12: {
            title: "Full Netherite Beacon",
            description: "Nights Passed exponentially boost XP gain toward 10^76.",
            cost: new Decimal(10),
            effect() {
                return player[this.layer].points.add(1).pow(4)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
        },
    },
    challenges: {
        11: {
            name: "Slay the Ender Dragon",
            challengeDescription: "XP gain is raised to ^0.25 and Mobs Killed gain is raised to ^0.5.",
            goalDescription: "10^25 XP",
            rewardDescription: "Multiply XP gain by 10^15x.",
            canComplete() { return player.points.gte(1e25) },
        },
    },
})
