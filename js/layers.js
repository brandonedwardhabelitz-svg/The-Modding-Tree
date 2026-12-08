addLayer("ST", {
    name: "stars ignited",
    symbol: "ST",
    position: 0,
    startData() { return {
        unlocked: true,
        points: new Decimal(0),
    }},
    color: "#FFD54F",
    requires: new Decimal(10),
    resource: "stars ignited",
    baseResource: "Starlight",
    baseAmount() {return player.points},
    type: "normal",
    exponent: 0.5,
    branches: ["PL"],
    gainMult() {
        let mult = new Decimal(1)
        if (hasUpgrade('ST', 13)) mult = mult.times(upgradeEffect('ST', 13))
        if (hasChallenge('ST', 11)) mult = mult.times(50)
        if (hasUpgrade('PL', 11)) mult = mult.times(upgradeEffect('PL', 11))
        return mult
    },
    gainExp() {
        let exp = new Decimal(1)
        if (hasUpgrade('GX', 13)) exp = exp.times(1.2)
        if (inChallenge('GX', 11)) exp = exp.times(0.5)
        if (inChallenge('UN', 11)) exp = exp.times(0.35)
        return exp
    },
    row: 0,
    hotkeys: [
        {key: "s", description: "S: Reset for Stars Ignited", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    layerShown(){return true},
    passiveGeneration() {
        return (hasMilestone('PL', 2) || hasMilestone('CL', 0)) ? 1 : 0
    },
    doReset(resettingLayer) {
        let keep = []
        if (resettingLayer == "PL" && hasMilestone("PL", 0)) keep.push("upgrades")
        if (resettingLayer == "GX" && hasMilestone("GX", 1)) keep.push("upgrades", "challenges")
        if (layers[resettingLayer].row >= 3) keep.push("upgrades", "challenges")
        if (layers[resettingLayer].row > this.row) layerDataReset(this.layer, keep)
    },
    upgrades: {
        11: {
            title: "Hydrogen Fusion",
            description: "Triple your Starlight gain.",
            cost: new Decimal(1),
        },
        12: {
            title: "Solar Flare",
            description: "Stars Ignited boost Starlight gain.",
            cost: new Decimal(4),
            effect() {
                return player[this.layer].points.add(1).pow(0.55)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
        },
        13: {
            title: "Gravity Well",
            description: "Starlight boosts Stars Ignited gain.",
            cost: new Decimal(15),
            effect() {
                return player.points.add(1).pow(0.2)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
        },
        14: {
            title: "Supernova Core",
            description: "Raise Starlight gain to ^1.15.",
            cost: new Decimal(250),
        },
    },
    challenges: {
        11: {
            name: "Red Giant Collapse",
            challengeDescription: "Starlight gain is raised to ^0.45.",
            goalDescription: "1.00 M Starlight",
            rewardDescription: "Multiply Stars Ignited by 50x and Starlight by 10x.",
            canComplete() { return player.points.gte(1e6) },
        },
    },
})

addLayer("PL", {
    name: "planets formed",
    symbol: "PL",
    position: 0,
    startData() { return {
        unlocked: false,
        points: new Decimal(0),
    }},
    color: "#26A69A",
    requires: new Decimal(100),
    resource: "planets formed",
    baseResource: "stars ignited",
    baseAmount() {return player.ST.points},
    type: "normal",
    exponent: 0.5,
    branches: ["GX"],
    gainMult() {
        let mult = new Decimal(1)
        if (hasMilestone('PL', 1)) mult = mult.times(10)
        if (hasUpgrade('GX', 11)) mult = mult.times(upgradeEffect('GX', 11))
        return mult
    },
    gainExp() {
        return new Decimal(1)
    },
    row: 1,
    hotkeys: [
        {key: "p", description: "P: Reset for Planets Formed", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    layerShown(){return player.ST.unlocked},
    passiveGeneration() {
        return (hasMilestone('GX', 0) || hasMilestone('CL', 0)) ? 1 : 0
    },
    doReset(resettingLayer) {
        let keep = []
        if (resettingLayer == "GX") keep.push("milestones")
        if (layers[resettingLayer].row >= 3) keep.push("milestones", "upgrades")
        if (layers[resettingLayer].row > this.row) layerDataReset(this.layer, keep)
    },
    milestones: {
        0: {
            requirementDescription: "5 Planets Formed",
            effectDescription: "Keep Stars Ignited upgrades on Planets reset.",
            done() { return player.PL.points.gte(5) }
        },
        1: {
            requirementDescription: "1.00 B Starlight",
            effectDescription: "Multiply Planets Formed gain by 10x.",
            done() { return player.points.gte(1e9) }
        },
        2: {
            requirementDescription: "25 Planets Formed",
            effectDescription: "Gain 100% of Stars Ignited per second.",
            done() { return player.PL.points.gte(25) }
        },
    },
    upgrades: {
        11: {
            title: "Protoplanetary Disk",
            description: "Planets Formed boost Stars Ignited gain.",
            cost: new Decimal(1),
            effect() {
                return player[this.layer].points.add(1).pow(0.45)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
        },
        12: {
            title: "Atmosphere & Oceans",
            description: "Multiply Starlight gain by 25x.",
            cost: new Decimal(10),
        },
        13: {
            title: "Ring Systems",
            description: "Planets Formed boost Starlight gain.",
            cost: new Decimal(500),
            effect() {
                return player[this.layer].points.add(1).pow(1.25)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
        },
    },
})

addLayer("GX", {
    name: "galaxies spun",
    symbol: "GX",
    position: 0,
    startData() { return {
        unlocked: false,
        points: new Decimal(0),
    }},
    color: "#5C6BC0",
    requires: new Decimal(50),
    resource: "galaxies spun",
    baseResource: "planets formed",
    baseAmount() {return player.PL.points},
    type: "normal",
    exponent: 0.5,
    branches: ["CL"],
    gainMult() {
        let mult = new Decimal(1)
        if (hasUpgrade('CL', 12)) mult = mult.times(upgradeEffect('CL', 12))
        return mult
    },
    gainExp() {
        return new Decimal(1)
    },
    row: 2,
    hotkeys: [
        {key: "g", description: "G: Reset for Galaxies Spun", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    layerShown(){return player.PL.unlocked},
    passiveGeneration() {
        return hasMilestone('CL', 1) ? 1 : 0
    },
    doReset(resettingLayer) {
        let keep = []
        if (layers[resettingLayer].row >= 3 && hasMilestone("CL", 0)) keep.push("milestones", "upgrades", "challenges")
        if (layers[resettingLayer].row > this.row) layerDataReset(this.layer, keep)
    },
    milestones: {
        0: {
            requirementDescription: "2 Galaxies Spun",
            effectDescription: "Gain 100% of Planets Formed per second.",
            done() { return player.GX.points.gte(2) }
        },
        1: {
            requirementDescription: "10 Galaxies Spun",
            effectDescription: "Keep Stars Ignited upgrades & Red Giant Collapse on Galaxy reset.",
            done() { return player.GX.points.gte(10) }
        },
    },
    upgrades: {
        11: {
            title: "Spiral Arms",
            description: "Galaxies Spun boost Planets Formed gain.",
            cost: new Decimal(1),
            effect() {
                return player[this.layer].points.add(1).pow(1.4)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
        },
        12: {
            title: "Supermassive Black Hole",
            description: "Galaxies Spun strongly boost Starlight gain.",
            cost: new Decimal(10),
            effect() {
                return player[this.layer].points.add(1).pow(4)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
        },
        13: {
            title: "Dark Matter Halo",
            description: "Raise Stars Ignited gain to ^1.2.",
            cost: new Decimal(250),
        },
    },
    challenges: {
        11: {
            name: "Andromeda Collision",
            challengeDescription: "Starlight is raised to ^0.3 and Stars Ignited to ^0.5.",
            goalDescription: "10.00 Oc Starlight",
            rewardDescription: "Multiply Starlight gain by 1.00 Qix.",
            canComplete() { return player.points.gte(1e28) },
        },
    },
})
addLayer("CL", {
    name: "galaxy clusters",
    symbol: "CL",
    position: 0,
    startData() { return {
        unlocked: false,
        points: new Decimal(0),
    }},
    color: "#00ACC1",
    requires: new Decimal(1e9),
    resource: "galaxy clusters",
    baseResource: "galaxies spun",
    baseAmount() {return player.GX.points},
    type: "normal",
    exponent: 0.45,
    branches: ["UN"],
    gainMult() {
        let mult = new Decimal(1)
        if (hasUpgrade('UN', 12)) mult = mult.times(upgradeEffect('UN', 12))
        if (hasChallenge('UN', 11)) mult = mult.times(1e33)
        return mult
    },
    gainExp() {
        return new Decimal(1)
    },
    row: 3,
    hotkeys: [
        {key: "c", description: "C: Reset for Galaxy Clusters", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    layerShown(){return player.GX.unlocked},
    passiveGeneration() {
        return hasMilestone('UN', 0) ? 1 : 0
    },
    doReset(resettingLayer) {
        let keep = []
        if (layers[resettingLayer].row >= 4 && hasMilestone("UN", 0)) keep.push("milestones", "upgrades")
        if (layers[resettingLayer].row > this.row) layerDataReset(this.layer, keep)
    },
    milestones: {
        0: {
            requirementDescription: "1 Galaxy Cluster",
            effectDescription: "Keep Galaxies milestones, upgrades, and Andromeda Collision on reset.",
            done() { return player.CL.points.gte(1) }
        },
        1: {
            requirementDescription: "5 Galaxy Clusters",
            effectDescription: "Gain 100% of Galaxies Spun per second.",
            done() { return player.CL.points.gte(5) }
        },
    },
    upgrades: {
        11: {
            title: "Cosmic Web Filaments",
            description: "Galaxy Clusters massively boost Starlight gain.",
            cost: new Decimal(1),
            effect() {
                return player[this.layer].points.add(1).pow(15)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
        },
        12: {
            title: "Gravitational Lensing",
            description: "Galaxy Clusters boost Galaxies Spun gain.",
            cost: new Decimal(10),
            effect() {
                return player[this.layer].points.add(1).pow(3)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
        },
    },
})

addLayer("UN", {
    name: "universes born",
    symbol: "UN",
    position: 0,
    startData() { return {
        unlocked: false,
        points: new Decimal(0),
    }},
    color: "#8E24AA",
    requires: new Decimal(1e24),
    resource: "universes born",
    baseResource: "galaxy clusters",
    baseAmount() {return player.CL.points},
    type: "normal",
    exponent: 0.4,
    branches: ["MV"],
    gainMult() {
        let mult = new Decimal(1)
        if (hasUpgrade('MV', 13)) mult = mult.times(1e100)
        return mult
    },
    gainExp() {
        return new Decimal(1)
    },
    row: 4,
    hotkeys: [
        {key: "u", description: "U: Reset for Universes Born", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    layerShown(){return player.CL.unlocked},
    passiveGeneration() {
        return hasMilestone('MV', 0) ? 1 : 0
    },
    doReset(resettingLayer) {
        let keep = []
        if (layers[resettingLayer].row >= 5 && hasMilestone("MV", 0)) keep.push("milestones", "upgrades", "challenges")
        if (layers[resettingLayer].row > this.row) layerDataReset(this.layer, keep)
    },
    milestones: {
        0: {
            requirementDescription: "1 Universe Born",
            effectDescription: "Keep Clusters milestones & upgrades and gain 100% of Clusters per second.",
            done() { return player.UN.points.gte(1) }
        },
    },
    upgrades: {
        11: {
            title: "Big Bang Inflation",
            description: "Universes Born hyper-boost Starlight gain.",
            cost: new Decimal(1),
            effect() {
                return player[this.layer].points.add(1).pow(80)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
        },
        12: {
            title: "Quantum Vacuum",
            description: "Universes Born boost Galaxy Clusters gain.",
            cost: new Decimal(25),
            effect() {
                return player[this.layer].points.add(1).pow(8)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
        },
    },
    challenges: {
        11: {
            name: "Heat Death",
            challengeDescription: "Stars Ignited gain is raised to ^0.35.",
            goalDescription: "1.00 Qag Starlight",
            rewardDescription: "Multiply Galaxy Clusters gain by 1.00 Dcx.",
            canComplete() { return player.points.gte(1e123) },
        },
    },
})

addLayer("MV", {
    name: "multiverse core",
    symbol: "MV",
    position: 0,
    startData() { return {
        unlocked: false,
        points: new Decimal(0),
    }},
    color: "#EC407A",
    requires: new Decimal(1e33),
    resource: "multiverse cores",
    baseResource: "universes born",
    baseAmount() {return player.UN.points},
    type: "normal",
    exponent: 0.4,
    gainMult() {
        return new Decimal(1)
    },
    gainExp() {
        return new Decimal(1)
    },
    row: 5,
    hotkeys: [
        {key: "m", description: "M: Reset for Multiverse Core", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    layerShown(){return player.UN.unlocked},
    milestones: {
        0: {
            requirementDescription: "1 Multiverse Core",
            effectDescription: "Keep Universes milestones, upgrades, and Heat Death completion, and gain 100% of Universes per second.",
            done() { return player.MV.points.gte(1) }
        },
    },
    upgrades: {
        11: {
            title: "Dimensional Rift",
            description: "Multiverse Cores raise Starlight gain to an exponent.",
            cost: new Decimal(1),
            effect() {
                return new Decimal(player[this.layer].points.add(1).log10()).add(1).pow(0.5).min(8)
            },
            effectDisplay() { return "^"+format(upgradeEffect(this.layer, this.id)) },
        },
        12: {
            title: "String Vibration",
            description: "Multiverse Cores raise Starlight's log10 to a power.",
            cost: new Decimal(100),
            effect() {
                return new Decimal(player[this.layer].points.add(10).log10()).log10().add(1).pow(2).min(60)
            },
            effectDisplay() { return "^^1 + ^"+format(upgradeEffect(this.layer, this.id)) },
        },
        13: {
            title: "Astrillion Ascension",
            description: "Adds +1 power-of-10 layer to Starlight gain to reach 1.00 Ast' Starlight!",
            cost: new Decimal("1e1000"),
        },
    },
})

addLayer("A", {
    startData() { return {
        unlocked: true,
        points: new Decimal(0),
    }},
    color: "#FFE082",
    resource: "achievements",
    row: "side",
    tooltip() {
        return ("Achievements")
    },
    achievementPopups: true,
    achievements: {
        11: {
            name: "First Spark",
            done() { return player.ST.points.gte(1) },
            tooltip: "Ignite your first Star.",
        },
        12: {
            name: "Supernova",
            done() { return hasUpgrade('ST', 14) },
            tooltip: "Buy Supernova Core.",
        },
        13: {
            name: "Red Giant Survivor",
            done() { return hasChallenge('ST', 11) },
            tooltip: "Complete Red Giant Collapse.",
        },
        14: {
            name: "World Builder",
            done() { return player.PL.points.gte(1) },
            tooltip: "Form your first Planet.",
        },
        21: {
            name: "Spiral Majesty",
            done() { return player.GX.points.gte(1) },
            tooltip: "Spin your first Galaxy.",
        },
        22: {
            name: "Andromeda Victor",
            done() { return hasChallenge('GX', 11) },
            tooltip: "Complete Andromeda Collision.",
        },
        23: {
            name: "Cosmic Web",
            done() { return player.CL.points.gte(1) },
            tooltip: "Form your first Galaxy Cluster.",
        },
        24: {
            name: "Big Bang",
            done() { return player.UN.points.gte(1) },
            tooltip: "Give birth to your first Universe.",
        },
        31: {
            name: "Beyond Heat Death",
            done() { return hasChallenge('UN', 11) },
            tooltip: "Complete Heat Death.",
        },
        32: {
            name: "Multiverse Architect",
            done() { return player.MV.points.gte(1) },
            tooltip: "Unlock the Multiverse Core.",
        },
        33: {
            name: "Millillion Starlight",
            done() { return player.points.gte("1e3003") },
            tooltip: "Reach 1.00 Mi Starlight.",
        },
        34: {
            name: "Astrillion Ascendant",
            done() { return player.points.gte(Decimal.fromComponents(1, 3, 3e15)) },
            tooltip: "Reach 1.00 Ast' Starlight and beat The Galactic Tree!",
        },
    },
})
