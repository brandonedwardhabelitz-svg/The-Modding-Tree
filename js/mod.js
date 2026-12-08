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
function standardTier1(n) {
	if (n <= 0) return ""
	let ones = ["", "U", "D", "T", "Qa", "Qi", "Sx", "Sp", "Oc", "No"]
	let tens = ["", "Dc", "Vg", "Tg", "Qag", "Qig", "Sxg", "Spg", "Ocg", "Ng"]
	let hundreds = ["", "Ce", "Dn", "Tc", "Qe", "Qu", "Sc", "So", "Oe", "Ne"]
	return ones[n % 10] + tens[Math.floor(n / 10) % 10] + hundreds[Math.floor(n / 100) % 10]
}

function standardTier2(t) {
	if (t <= 0) return ""
	let low = standardTier1(t % 1000)
	let hi = Math.floor(t / 1000)
	if (hi === 0) return low
	let big = [
		"", "Mi", "Mc", "Na", "Pc", "Fm", "At", "Zp", "Yc", "Xn",
		"Vec", "Mec", "Duec", "Trec", "Tetrec", "Pentec", "Hexec", "Heptec", "Octec", "Ennec",
		"Ic", "UIc", "DIc", "TIc", "QaIc", "QiIc", "SxIc", "SpIc", "OcIc", "NoIc",
		"Trc", "UTrc", "DTrc", "TTrc", "QaTrc", "QiTrc", "SxTrc", "SpTrc", "OcTrc", "NoTrc",
		"Tec", "UTec", "DTec", "TTec", "QaTec", "QiTec", "SxTec", "SpTec", "OcTec", "NoTec",
		"Pec", "UPec", "DPec", "TPec", "QaPec", "QiPec", "SxPec", "SpPec", "OcPec", "NoPec",
		"Hxc", "UHxc", "DHxc", "THxc", "QaHxc", "QiHxc", "SxHxc", "SpHxc", "OcHxc", "NoHxc",
		"Hpc", "UHpc", "DHpc", "THpc", "QaHpc", "QiHpc", "SxHpc", "SpHpc", "OcHpc", "NoHpc",
		"Occ", "UOcc", "DOcc", "TOcc", "QaOcc", "QiOcc", "SxOcc", "SpOcc", "OcOcc", "NoOcc",
		"Enc", "UEnc", "DEnc", "TEnc", "QaEnc", "QiEnc", "SxEnc", "SpEnc", "OcEnc", "NoEnc",
		"Hc"
	]
	let parts = []
	let idx = 1
	while (hi > 0 && idx < big.length) {
		let chunk = hi % 1000
		if (chunk > 0) {
			let prefix = chunk === 1 ? "" : standardTier1(chunk)
			parts.unshift(prefix + big[idx])
		}
		hi = Math.floor(hi / 1000)
		idx++
	}
	if (low) parts.push(low)
	return parts.join("-")
}

function standardFormat(decimal, precision) {
	let shortNames = ["", "K", "M", "B", "T", "Qa", "Qi", "Sx", "Sp", "Oc", "No"]
	let e = new Decimal(decimal.log10()).floor()
	let tier = e.div(3).floor()
	if (tier.lt(11)) {
		let mantissa = decimal.div(Decimal.pow(10, tier.mul(3)))
		if (mantissa.toStringWithDecimalPlaces(precision) == 1000) {
			mantissa = decimalOne
			tier = tier.add(1)
		}
		if (tier.lt(11)) {
			return mantissa.toStringWithDecimalPlaces(precision) + " " + shortNames[tier.toNumber()]
		}
	}
	if (tier.lt(1e303)) {
		if (tier.lt(1e12)) {
			let mantissa = decimal.div(Decimal.pow(10, tier.mul(3)))
			if (mantissa.toStringWithDecimalPlaces(precision) == 1000) {
				mantissa = decimalOne
				tier = tier.add(1)
			}
			if (tier.lt(1e12)) {
				return mantissa.toStringWithDecimalPlaces(precision) + " " + standardTier2(tier.sub(1).toNumber())
			}
		}
		let big2 = [
			"", "Mi", "Mc", "Na", "Pc", "Fm", "At", "Zp", "Yc", "Xn",
			"Vec", "Mec", "Duec", "Trec", "Tetrec", "Pentec", "Hexec", "Heptec", "Octec", "Ennec",
			"Ic", "UIc", "DIc", "TIc", "QaIc", "QiIc", "SxIc", "SpIc", "OcIc", "NoIc",
			"Trc", "UTrc", "DTrc", "TTrc", "QaTrc", "QiTrc", "SxTrc", "SpTrc", "OcTrc", "NoTrc",
			"Tec", "UTec", "DTec", "TTec", "QaTec", "QiTec", "SxTec", "SpTec", "OcTec", "NoTec",
			"Pec", "UPec", "DPec", "TPec", "QaPec", "QiPec", "SxPec", "SpPec", "OcPec", "NoPec",
			"Hxc", "UHxc", "DHxc", "THxc", "QaHxc", "QiHxc", "SxHxc", "SpHxc", "OcHxc", "NoHxc",
			"Hpc", "UHpc", "DHpc", "THpc", "QaHpc", "QiHpc", "SxHpc", "SpHpc", "OcHpc", "NoHpc",
			"Occ", "UOcc", "DOcc", "TOcc", "QaOcc", "QiOcc", "SxOcc", "SpOcc", "OcOcc", "NoOcc",
			"Enc", "UEnc", "DEnc", "TEnc", "QaEnc", "QiEnc", "SxEnc", "SpEnc", "OcEnc", "NoEnc",
			"Hc"
		]
		let logTier = new Decimal(tier.log10()).floor()
		let exp3 = logTier.div(3).floor().toNumber()
		let lead = tier.div(Decimal.pow(1000, exp3)).floor().toNumber()
		let subExp3 = exp3 - 1
		let rem = tier.sub(Decimal.mul(lead, Decimal.pow(1000, exp3)))
		let subLead = subExp3 >= 0 ? rem.div(Decimal.pow(1000, subExp3)).floor().toNumber() : 0
		if (exp3 < big2.length) {
			let p1 = (lead === 1 ? "" : standardTier1(lead)) + big2[exp3]
			if (subExp3 >= 1 && subLead > 0) {
				let p2 = (subLead === 1 ? "" : standardTier1(subLead)) + big2[subExp3]
				return p1 + "-" + p2
			}
			return p1
		}
	}
	let tier3Names = [
		"", "Kla'", "Mga'", "Gig'", "Ter'", "Pet'", "Exa'", "Zet'", "Yot'", "Ast'",
		"Lun'", "Ferm'", "Jov'", "Sol'", "Bet'", "Gloc'", "Gax'", "Sup'", "Vers'", "Mult'"
	]
	let logTier = new Decimal(tier.log10()).floor()
	let t3Index = logTier.div(3).floor().toNumber()
	if (t3Index < tier3Names.length) {
		let base = Decimal.pow(1000, t3Index)
		let lead = tier.div(base).floor().toNumber()
		let remTier = tier.sub(Decimal.mul(lead, base))
		let subIndex = t3Index - 1
		let subLead = subIndex >= 1 ? remTier.div(Decimal.pow(1000, subIndex)).floor().toNumber() : 0
		let prefix = lead === 1 ? "" : standardTier2(lead)
		let out = prefix + tier3Names[t3Index]
		if (subIndex >= 1 && subLead > 0) {
			let subPrefix = subLead === 1 ? "" : standardTier2(subLead)
			out += "-" + subPrefix + tier3Names[subIndex]
		}
		return out
	}
	return "e" + format(e, precision)
}

function format(decimal, precision = 2, small) {
	small = small || modInfo.allowSmall
	decimal = new Decimal(decimal)
	if (isNaN(decimal.sign) || isNaN(decimal.layer) || isNaN(decimal.mag)) {
		player.hasNaN = true;
		return "NaN"
	}
	if (decimal.sign < 0) return "-" + format(decimal.neg(), precision, small)
	if (decimal.mag == Number.POSITIVE_INFINITY) return "Infinity"
	if (decimal.gte("eeee1000")) {
		var slog = decimal.slog()
		if (slog.gte(1e6)) return "F" + format(slog.floor())
		else return Decimal.pow(10, slog.sub(slog.floor())).toStringWithDecimalPlaces(3) + "F" + commaFormat(slog.floor(), 0)
	}
	else if (decimal.gte(1e3) && decimal.lt("1F1e300")) return standardFormat(decimal, precision)
	else if (decimal.gte(1e3)) return exponentialFormat(decimal, precision)
	else if (decimal.gte(0.0001) || !small) return regularFormat(decimal, precision)
	else if (decimal.eq(0)) return (0).toFixed(precision)

	decimal = invertOOM(decimal)
	let val = ""
	if (decimal.lt("1e1000")) {
		val = exponentialFormat(decimal, precision)
		return val.replace(/([^(?:e|F)]*)$/, '-$1')
	}
	else
		return format(decimal, precision) + "⁻¹"
}
