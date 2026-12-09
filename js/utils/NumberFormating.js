const decimalZero = new Decimal(0)
const decimalOne = new Decimal(1)

const STANDARD_ONES = ["", "U", "D", "T", "Qa", "Qi", "Sx", "Sp", "Oc", "No"]
const STANDARD_TENS = ["", "Dc", "Vg", "Tg", "Qg", "Qi", "Sg", "St", "Og", "Ng"]
const STANDARD_HUNDREDS = ["", "Ce", "Dn", "Tc", "Qe", "Qu", "Si", "Sc", "Oe", "Ne"]

function exponentialFormat(num, precision, mantissa = true) {
    let e = new Decimal(num.log10()).floor()
    let m = num.div(Decimal.pow(10, e))
    if (Number(m.toStringWithDecimalPlaces(precision)) >= 10) {
        m = decimalOne
        e = e.add(1)
    }
    e = (e.gte(1e9) ? format(e, 3) : (e.gte(10000) ? commaFormat(e, 0) : e.toStringWithDecimalPlaces(0)))
    return mantissa ? m.toStringWithDecimalPlaces(precision) + "e" + e : "e" + e
}

function commaFormat(num, precision) {
    if (num === null || num === undefined) return "NaN"
    if (num.mag < 0.001) return (0).toFixed(precision)
    let portions = num.toStringWithDecimalPlaces(precision).split(".")
    portions[0] = portions[0].replace(/(\d)(?=(\d\d\d)+(?!\d))/g, "$1,")
    return portions.length == 1 ? portions[0] : portions[0] + "." + portions[1]
}

function regularFormat(num, precision) {
    if (num === null || num === undefined) return "NaN"
    if (num.mag < 0.0001) return (0).toFixed(precision)
    if (num.mag < 0.1 && precision !== 0) precision = Math.max(precision, 4)
    return num.toStringWithDecimalPlaces(precision)
}

function fixValue(x, y = 0) {
    return x || new Decimal(y)
}

function sumValues(x) {
    x = Object.values(x)
    return !x[0] ? decimalZero : x.reduce((a, b) => Decimal.add(a, b))
}

function getStandardSuffix(tier) {
    let shortNames = ["", "K", "M", "B", "T", "Qa", "Qi", "Sx", "Sp", "Oc", "No"]
    if (tier < shortNames.length) return shortNames[tier]
    let t = tier - 1
    return STANDARD_ONES[t % 10] + STANDARD_TENS[Math.floor(t / 10) % 10] + STANDARD_HUNDREDS[Math.floor(t / 100) % 10]
}

function standardFormat(decimal, precision) {
    let e = new Decimal(decimal.log10()).floor()
    let tier = e.div(3).floor().toNumber()
    if (tier >= 1001) return exponentialFormat(decimal, precision)
    let mantissa = decimal.div(Decimal.pow(10, tier * 3))
    if (Number(mantissa.toStringWithDecimalPlaces(precision)) >= 1000) {
        mantissa = decimalOne
        tier += 1
    }
    if (tier >= 1001) return exponentialFormat(decimal, precision)
    return mantissa.toStringWithDecimalPlaces(precision) + " " + getStandardSuffix(tier)
}

function format(decimal, precision = 2, small) {
    small = small || (typeof modInfo !== "undefined" && modInfo.allowSmall)
    decimal = new Decimal(decimal)
    if (isNaN(decimal.sign) || isNaN(decimal.layer) || isNaN(decimal.mag)) {
        if (typeof player !== "undefined") player.hasNaN = true
        return "NaN"
    }
    if (decimal.sign < 0) return "-" + format(decimal.neg(), precision, small)
    if (decimal.mag == Number.POSITIVE_INFINITY) return "Infinity"
    if (decimal.gte("eeee1000")) {
        var slog = new Decimal(decimal.slog())
        if (slog.gte(1e6)) return "F" + format(slog.floor())
        else return Decimal.pow(10, slog.sub(slog.floor())).toStringWithDecimalPlaces(3) + "F" + commaFormat(slog.floor(), 0)
    }
    if (decimal.gte(1e3) && decimal.lt("1e3003")) return standardFormat(decimal, precision)
    if (decimal.gte(1e3)) return exponentialFormat(decimal, precision)
    if (decimal.gte(0.0001) || !small) return regularFormat(decimal, precision)
    if (decimal.eq(0)) return (0).toFixed(precision)
    decimal = invertOOM(decimal)
    if (decimal.lt("1e1000")) return exponentialFormat(decimal, precision).replace(/([^(?:e|F)]*)$/, '-$1')
    return format(decimal, precision) + "⁻¹"
}

function formatWhole(decimal) {
    decimal = new Decimal(decimal)
    if (decimal.gte(1e3)) return format(decimal, 2)
    if (decimal.lte(0.99) && !decimal.eq(0)) return format(decimal, 2)
    return format(decimal, 0)
}

function formatTime(s) {
    if (s < 60) return format(s) + "s"
    if (s < 3600) return formatWhole(Math.floor(s / 60)) + "m " + format(s % 60) + "s"
    if (s < 86400) return formatWhole(Math.floor(s / 3600)) + "h " + formatWhole(Math.floor(s / 60) % 60) + "m " + format(s % 60) + "s"
    if (s < 31536000) return formatWhole(Math.floor(s / 86400) % 365) + "d " + formatWhole(Math.floor(s / 3600) % 24) + "h " + formatWhole(Math.floor(s / 60) % 60) + "m " + format(s % 60) + "s"
    return formatWhole(Math.floor(s / 31536000)) + "y " + formatWhole(Math.floor(s / 86400) % 365) + "d " + formatWhole(Math.floor(s / 3600) % 24) + "h " + formatWhole(Math.floor(s / 60) % 60) + "m " + format(s % 60) + "s"
}

function toPlaces(x, precision, maxAccepted) {
    x = new Decimal(x)
    let result = x.toStringWithDecimalPlaces(precision)
    if (new Decimal(result).gte(maxAccepted)) result = new Decimal(maxAccepted - Math.pow(0.1, precision)).toStringWithDecimalPlaces(precision)
    return result
}

function formatSmall(x, precision = 2) {
    return format(x, precision, true)
}

function invertOOM(x) {
    let e = new Decimal(x.log10()).ceil()
    let m = x.div(Decimal.pow(10, e))
    return new Decimal(10).pow(e.neg()).times(m)
}

const decimalOne = new Decimal(1)

const STANDARD_ONES = ["", "U", "D", "T", "Qa", "Qi", "Sx", "Sp", "Oc", "No"]
const STANDARD_TENS = ["", "Dc", "Vg", "Tg", "Qag", "Qig", "Sxg", "Spg", "Ocg", "Ng"]
const STANDARD_HUNDREDS = ["", "Ce", "Dn", "Tc", "Qe", "Qu", "Sc", "So", "Oe", "Ne"]

const STANDARD_BIG = [
    "", "Mi", "Mc", "Na", "Pc", "Fm", "At", "Zp", "Yc", "Xn",
    "Vec", "Mec", "Duec", "Trec", "Tetrec", "Pentec", "Hexec", "Heptec", "Octec", "Ennec",
    "Ic", "UIc", "DIc", "TIc", "QaIc", "QiIc", "SxIc", "SpIc", "OcIc", "NoIc",
    "Trc", "UTrc", "DTrc", "TTrc", "QaTrc", "QiTrc", "SxTrc", "SpTrc", "OcTrc", "NoTrc",
    "Tec", "UTec", "DTec", "TTec", "QaTec", "QiTec", "SxTec", "SpTec", "OcTec", "NoTec",
    "Pec", "UPec", "DPec", "TPec", "QaPec", "QiPec", "SxPec", "SpPec", "OcPec", "NoPec",
    "Hxc", "UHxc", "DHxc", "THxc", "QaHxc", "QiHxc", "SxHxc", "SpHxc", "OcHxc", "NoHxc",
    "Hpc", "UHpc", "DHpc", "THpc", "QaHpc", "QiHpc", "SxHpc", "SpHpc", "OcHpc", "NoHpc",
    "Occ", "UOcc", "DOcc", "TOcc", "QaOcc", "QiOcc", "SxOcc", "SpOcc", "OcOcc", "NoOcc",
    "Enc", "UEnc", "DEnc", "TEnc", "QaEnc", "QiEnc", "SxEnc", "SpEnc", "OcEnc", "NoEnc", "Hc"
]

const STANDARD_TIER3 = [
    "", "Kla'", "Mga'", "Gig'", "Ter'", "Pet'", "Exa'", "Zet'", "Yot'", "Ast'",
    "Lun'", "Ferm'", "Jov'", "Sol'", "Bet'", "Gloc'", "Gax'", "Sup'", "Vers'", "Mult'"
]

const HYPER_SYLLABLES = [
    "VexKroT", "MalZuQ", "NyxVorP", "KelDraM", "KryZelB", "TorVunX", "ZyrThaK", "MorFenL",
    "QorVelG", "SarPloN", "PhxDraW", "JorKuvB", "DraxHelR", "VunTepS", "MyrSolV", "KexDroF",
    "LuxFenT", "ZorMalK", "AetKorZ", "PelVexD", "ChrVunL", "DaxTorG", "EonZelM", "KroFenP",
    "VoiTraN", "SelVurK", "NulKexP", "VorZanT", "AbyDorS", "MelKriV", "ChaVenR", "TorZelQ",
    "NoxFelT", "KruVanM", "ZenTorV", "PelKroS", "ArcMelK", "VorZinP", "CelVorD", "KelTruN"
]

const HYPER_SYMBOLS = ["'", "^", "*", "~", "#", "@", "$", "%", "&", "!", "?", "+", "=", "/", "|", ":", ";", "_", "-", "<>", "{}", "[]", "()", "/*", "**", "^^", "~~", "##", "@@", "$$", "%%", "&&", "!!", "??", "++", "==", "//"]

function exponentialFormat(num, precision, mantissa = true) {
    let e = new Decimal(num.log10()).floor()
    let m = num.div(Decimal.pow(10, e))
    if (Number(m.toStringWithDecimalPlaces(precision)) >= 10) { m = decimalOne; e = e.add(1) }
    e = (e.gte(1e9) ? format(e, 3) : (e.gte(10000) ? commaFormat(e, 0) : e.toStringWithDecimalPlaces(0)))
    return mantissa ? m.toStringWithDecimalPlaces(precision) + "e" + e : "e" + e
}

function commaFormat(num, precision) {
    if (num === null || num === undefined) return "NaN"
    if (num.mag < 0.001) return (0).toFixed(precision)
    let portions = num.toStringWithDecimalPlaces(precision).split(".")
    portions[0] = portions[0].replace(/(\d)(?=(\d\d\d)+(?!\d))/g, "$1,")
    return portions.length == 1 ? portions[0] : portions[0] + "." + portions[1]
}

function regularFormat(num, precision) {
    if (num === null || num === undefined) return "NaN"
    if (num.mag < 0.0001) return (0).toFixed(precision)
    if (num.mag < 0.1 && precision !== 0) precision = Math.max(precision, 4)
    return num.toStringWithDecimalPlaces(precision)
}

function fixValue(x, y = 0) { return x || new Decimal(y) }

function sumValues(x) {
    x = Object.values(x)
    return !x[0] ? decimalZero : x.reduce((a, b) => Decimal.add(a, b))
}

function standardTier1(n) {
    n = Math.floor(n)
    if (n <= 0) return ""
    return STANDARD_ONES[n % 10] + STANDARD_TENS[Math.floor(n / 10) % 10] + STANDARD_HUNDREDS[Math.floor(n / 100) % 10]
}

function standardTier2(t) {
    t = Math.floor(t)
    if (t <= 0) return ""
    let low = standardTier1(t % 1000), hi = Math.floor(t / 1000)
    if (hi === 0) return low
    let parts = [], idx = 1
    while (hi > 0 && idx < STANDARD_BIG.length) {
        let chunk = hi % 1000
        if (chunk > 0) parts.unshift((chunk === 1 ? "" : standardTier1(chunk)) + STANDARD_BIG[idx])
        hi = Math.floor(hi / 1000); idx++
    }
    if (low) parts.push(low)
    return parts.join("-")
}

function hyperFormat(decimal, precision) {
    let slog = new Decimal(decimal.slog())
    let slogNum = slog.toNumber()
    let progress = Math.min(1, Math.max(0, (slogNum - 3.301) / (308 - 3.301)))
    let curved = Math.pow(progress, 0.35)
    let chainLength = 2 + Math.floor(curved * 14)
    let seed = Math.floor(curved * 10000)
    let prefix = ""
    for (let i = 0; i < chainLength; i++) {
        prefix += HYPER_SYLLABLES[(seed + i * 7 + i * i) % HYPER_SYLLABLES.length]
        if (i < chainLength - 1) prefix += HYPER_SYMBOLS[(seed + i * 5) % HYPER_SYMBOLS.length]
    }
    let floorSlog = slog.floor()
    let mantissa = Decimal.pow(10, slog.sub(floorSlog))
    if (Number(mantissa.toStringWithDecimalPlaces(precision)) >= 10) { mantissa = decimalOne; floorSlog = floorSlog.add(1) }
    let tower = floorSlog.gte(10000) ? commaFormat(floorSlog, 0) : floorSlog.toStringWithDecimalPlaces(0)
    return mantissa.toStringWithDecimalPlaces(precision) + " " + prefix + " (F" + tower + ")"
}

function standardFormat(decimal, precision) {
    let shortNames = ["", "K", "M", "B", "T", "Qa", "Qi", "Sx", "Sp", "Oc", "No"]
    let e = new Decimal(decimal.log10()).floor()
    let tier = e.div(3).floor()
    if (tier.lt(11)) {
        let mantissa = decimal.div(Decimal.pow(10, tier.mul(3)))
        if (Number(mantissa.toStringWithDecimalPlaces(precision)) >= 1000) { mantissa = decimalOne; tier = tier.add(1) }
        if (tier.lt(11)) return mantissa.toStringWithDecimalPlaces(precision) + " " + shortNames[tier.toNumber()]
    }
    if (tier.lt(1e12)) {
        let mantissa = decimal.div(Decimal.pow(10, tier.mul(3)))
        if (Number(mantissa.toStringWithDecimalPlaces(precision)) >= 1000) { mantissa = decimalOne; tier = tier.add(1) }
        if (tier.lt(1e12)) return mantissa.toStringWithDecimalPlaces(precision) + " " + standardTier2(tier.sub(1).toNumber())
    }
    let adjTier = tier.sub(1), logTier = new Decimal(adjTier.log10()).floor()
    if (adjTier.lt("1e303")) {
        let exp3 = logTier.div(3).floor().toNumber(), base = Decimal.pow(1000, exp3)
        let lead = adjTier.div(base).floor().toNumber(), subExp3 = exp3 - 1
        let rem = adjTier.sub(Decimal.mul(lead, base))
        let subLead = subExp3 >= 0 ? rem.div(Decimal.pow(1000, subExp3)).floor().toNumber() : 0
        if (exp3 < STANDARD_BIG.length) {
            let p1 = (lead === 1 ? "" : standardTier1(lead)) + STANDARD_BIG[exp3]
            if (subExp3 >= 1 && subLead > 0) return p1 + "-" + (subLead === 1 ? "" : standardTier1(subLead)) + STANDARD_BIG[subExp3]
            return p1
        }
    }
    let t3Index = logTier.sub(300).div(3).floor().toNumber()
    if (t3Index >= 1 && t3Index < STANDARD_TIER3.length) {
        let base = Decimal.pow(1000, t3Index + 100), lead = adjTier.div(base).floor().toNumber()
        let remTier = adjTier.sub(Decimal.mul(lead, base)), subIndex = t3Index - 1
        let subLead = subIndex >= 1 ? remTier.div(Decimal.pow(1000, subIndex + 100)).floor().toNumber() : 0
        let out = (lead === 1 ? "" : standardTier2(lead)) + STANDARD_TIER3[t3Index]
        if (subIndex >= 1 && subLead > 0) out += "-" + (subLead === 1 ? "" : standardTier2(subLead)) + STANDARD_TIER3[subIndex]
        return out
    }
    return exponentialFormat(decimal, precision)
}

function format(decimal, precision = 2, small) {
    small = small || modInfo.allowSmall
    decimal = new Decimal(decimal)
    if (isNaN(decimal.sign) || isNaN(decimal.layer) || isNaN(decimal.mag)) { player.hasNaN = true; return "NaN" }
    if (decimal.sign < 0) return "-" + format(decimal.neg(), precision, small)
    if (decimal.mag == Number.POSITIVE_INFINITY) return "Infinity"
    if (decimal.layer >= 2 || (decimal.layer === 1 && decimal.mag >= 100)) {
        let slog = new Decimal(decimal.slog()), slogVal = slog.toNumber()
        if (slogVal >= 3.301 && slogVal <= 308) return hyperFormat(decimal, precision)
        if (slogVal > 308) return slog.gte(1e6) ? "F" + format(slog.floor()) : Decimal.pow(10, slog.sub(slog.floor())).toStringWithDecimalPlaces(3) + "F" + commaFormat(slog.floor(), 0)
    }
    if (decimal.gte(1e3)) return standardFormat(decimal, precision)
    if (decimal.gte(0.0001) || !small) return regularFormat(decimal, precision)
    if (decimal.eq(0)) return (0).toFixed(precision)
    decimal = invertOOM(decimal)
    if (decimal.lt("1e1000")) return exponentialFormat(decimal, precision).replace(/([^(?:e|F)]*)$/, '-$1')
    return format(decimal, precision) + "⁻¹"
}

function formatWhole(decimal) {
    decimal = new Decimal(decimal)
    if (decimal.gte(1e3)) return format(decimal, 2)
    if (decimal.lte(0.99) && !decimal.eq(0)) return format(decimal, 2)
    return format(decimal, 0)
}

function formatTime(s) {
    if (s < 60) return format(s) + "s"
    if (s < 3600) return formatWhole(Math.floor(s / 60)) + "m " + format(s % 60) + "s"
    if (s < 86400) return formatWhole(Math.floor(s / 3600)) + "h " + formatWhole(Math.floor(s / 60) % 60) + "m " + format(s % 60) + "s"
    if (s < 31536000) return formatWhole(Math.floor(s / 86400) % 365) + "d " + formatWhole(Math.floor(s / 3600) % 24) + "h " + formatWhole(Math.floor(s / 60) % 60) + "m " + format(s % 60) + "s"
    return formatWhole(Math.floor(s / 31536000)) + "y " + formatWhole(Math.floor(s / 86400) % 365) + "d " + formatWhole(Math.floor(s / 3600) % 24) + "h " + formatWhole(Math.floor(s / 60) % 60) + "m " + format(s % 60) + "s"
}

function toPlaces(x, precision, maxAccepted) {
    x = new Decimal(x)
    let result = x.toStringWithDecimalPlaces(precision)
    if (new Decimal(result).gte(maxAccepted)) result = new Decimal(maxAccepted - Math.pow(0.1, precision)).toStringWithDecimalPlaces(precision)
    return result
}

function formatSmall(x, precision = 2) { return format(x, precision, true) }

function invertOOM(x) {
    let e = new Decimal(x.log10()).ceil(), m = x.div(Decimal.pow(10, e))
return new Decimal(10).pow(e.neg()).times(m)
}