function exponentialFormat(num, precision, mantissa = true) {
    let e = new Decimal(num.log10()).floor()
    let m = num.div(Decimal.pow(10, e))
    if (m.toStringWithDecimalPlaces(precision) == 10) {
        m = decimalOne
        e = e.add(1)
    }
    e = (e.gte(1e9) ? format(e, 3) : (e.gte(10000) ? commaFormat(e, 0) : e.toStringWithDecimalPlaces(0)))
    if (mantissa)
        return m.toStringWithDecimalPlaces(precision) + "e" + e
    else return "e" + e
}

function commaFormat(num, precision) {
    if (num === null || num === undefined) return "NaN"
    if (num.mag < 0.001) return (0).toFixed(precision)
    let init = num.toStringWithDecimalPlaces(precision)
    let portions = init.split(".")
    portions[0] = portions[0].replace(/(\d)(?=(\d\d\d)+(?!\d))/g, "$1,")
    if (portions.length == 1) return portions[0]
    return portions[0] + "." + portions[1]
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
    if (!x[0]) return decimalZero
    return x.reduce((a, b) => Decimal.add(a, b))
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
    let logTier = new Decimal(tier.log10()).floor()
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

function formatWhole(decimal) {
    decimal = new Decimal(decimal)
    if (decimal.gte(1e3)) return format(decimal, 2)
    if (decimal.lte(0.99) && !decimal.eq(0)) return format(decimal, 2)
    return format(decimal, 0)
}

function formatTime(s) {
    if (s < 60) return format(s) + "s"
    else if (s < 3600) return formatWhole(Math.floor(s / 60)) + "m " + format(s % 60) + "s"
    else if (s < 86400) return formatWhole(Math.floor(s / 3600)) + "h " + formatWhole(Math.floor(s / 60) % 60) + "m " + format(s % 60) + "s"
    else if (s < 31536000) return formatWhole(Math.floor(s / 86400) % 365) + "d " + formatWhole(Math.floor(s / 3600) % 24) + "h " + formatWhole(Math.floor(s / 60) % 60) + "m " + format(s % 60) + "s"
    else return formatWhole(Math.floor(s / 31536000)) + "y " + formatWhole(Math.floor(s / 86400) % 365) + "d " + formatWhole(Math.floor(s / 3600) % 24) + "h " + formatWhole(Math.floor(s / 60) % 60) + "m " + format(s % 60) + "s"
}

function toPlaces(x, precision, maxAccepted) {
    x = new Decimal(x)
    let result = x.toStringWithDecimalPlaces(precision)
    if (new Decimal(result).gte(maxAccepted)) {
        result = new Decimal(maxAccepted - Math.pow(0.1, precision)).toStringWithDecimalPlaces(precision)
    }
    return result
}

function formatSmall(x, precision = 2) {
    return format(x, precision, true)
}

function invertOOM(x) {
    let e = new Decimal(x.log10()).ceil()
    let m = x.div(Decimal.pow(10, e))
    e = e.neg()
    x = new Decimal(10).pow(e).times(m)
    return x
}
