const decimalZero = new Decimal(0);
const decimalOne = new Decimal(1);

const STANDARD_ONES = ["", "U", "D", "T", "Qa", "Qi", "Sx", "Sp", "Oc", "No"];
const STANDARD_TENS = ["", "Dc", "Vg", "Tg", "Qag", "Qig", "Sxg", "Spg", "Ocg", "Ng"];
const STANDARD_HUNDREDS = ["", "Ce", "Dn", "Tc", "Qe", "Qu", "Sc", "So", "Oe", "Ne"];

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
    "Enc", "UEnc", "DEnc", "TEnc", "QaEnc", "QiEnc", "SxEnc", "SpEnc", "OcEnc", "NoEnc",
    "Hc"
];

const STANDARD_TIER3 = [
    "", "Kla'", "Mga'", "Gig'", "Ter'", "Pet'", "Exa'", "Zet'", "Yot'", "Ast'",
    "Lun'", "Ferm'", "Jov'", "Sol'", "Bet'", "Gloc'", "Gax'", "Sup'", "Vers'", "Mult'"
];

const HYPER_PREFIXES = [
    // Phase 1: e1e100 to e1e1e1000 (Double-Cluster Compound Names)
    "VexKroT'MalZuQ",
    "NyxVorP'KelDraM",
    "KryZelB'TorVunX",
    "ZyrThaK'MorFenL",
    "QorVelG'SarPloN",
    "PhxDraW'JorKuvB",
    "DraxHelR'VunTepS",
    "MyrSolV'KexDroF",
    "LuxFenT'ZorMalK",
    "AetKorZ'PelVexD",
    "ChrVunL'DaxTorG",
    "EonZelM'KroFenP",
    "VoiTraN'SelVurK",
    "NulKexP'VorZanT",
    "AbyDorS'MelKriV",
    "ChaVenR'TorZelQ",
    "NoxFelT'KruVanM",
    "ZenTorV'PelKroS",

    // Phase 2: 1F5 to 1F100 (Triple-Cluster Escalation)
    "ArcMelK^VorZinP~KelTruN",
    "CelVorD*KelTruN#SarVexL",
    "NebKroF~SarVexL@TorPloK",
    "QuaZelG#TorPloK$FenKuvR",
    "PulTraH@FenKuvR%DaxTepM",
    "MagVunJ$DaxTepM&ZorDroS",
    "SynKexL%ZorDroS!PelMalV",
    "FluxDorM&PelMalV?KroVexT",
    "VorFelN!KroVexT+SarTorK",
    "RiftVenP?SarTorK=MelFenL",
    "WarpTorQ+MelFenL/VorZanP",
    "ApexMelR=VorZanP|KelKriM",
    "ParaVorS/KelKriM:TorZelQ",
    "MetaKroT|TorZelQ;KruVanS",
    "OmniZelV:KruVanS_PelKroD",
    "InfiTraW;PelKroD-VorZinF",
    "UltiVunX_VorZinF^KelTruG",
    "FinKexZ-KelTruG*DaxTepH",

    // Phase 3: F100 to F1e15 (Quad-Cluster Symbol Storms)
    "KroVexM^ZelTorP*FenKuvS~DaxPloR#MorZanV",
    "VunDraK*PelMalT~KorVexW#ZelTruY$SarFenB",
    "ZelMorN~VorZanQ#TraKuvZ$MelDroC%KelTorF",
    "ThaPelR#KruVanS$VoiTepA%DaxKriE&VorMalH",
    "VelSarT$PelKroV%NulZelD&ChaVunG!TorZanJ",
    "DraVorW%VorZinX&AbyFenF!NoxTruH?MelKuvL",
    "HelKroY&KelTruZ!ChaTorH?ZenVexJ+PelDroN",
    "SolZelB!SarVexC?NoxKuvJ+ArcZanL=VorPloP",
    "FenTraD?TorPloF+ZenFenL=CelKriN/KelZelR",
    "KorVunF+FenKuvH=ArcMalN/NebTruP|SarTorT",
    "VunKexH=DaxTepJ/CelZanP|QuaVexR:TorKuvV",
    "ZelDorJ/ZorDroL|NebKriR:PulPloT;FenZanX",
    "TraVenL|PelMalN:QuaTruT;MagKuvV_DaxKriZ",
    "KexFelN:KroVexP;PulVexV_SynTepX-ZorTruB",
    "DorTorP;SarTorR_MagPloX-FluxDroZ^PelZanD",
    "VenMelR_MelFenT-FluxKuvZ^VorMalB*KroKriF",

    // Phase 4: F1e15 to F1e308 (Ultra-Long Hyper-Chains)
    "ArcKroVexM^ZelTorP*FenKuvS~DaxPloR#MorZanV@KelTruN$SarVexL",
    "CelVunDraK*PelMalT~KorVexW#ZelTruY$SarFenB%TorPloK&FenKuvR",
    "NebZelMorN~VorZanQ#TraKuvZ$MelDroC%KelTorF&DaxTepM!ZorDroS",
    "QuaThaPelR#KruVanS$VoiTepA%DaxKriE&VorMalH!PelMalV?KroVexT",
    "PulVelSarT$PelKroV%NulZelD&ChaVunG!TorZanJ?SarTorK+MelFenL",
    "MagDraVorW%VorZinX&AbyFenF!NoxTruH?MelKuvL+VorZanP=KelKriM",
    "SynHelKroY&KelTruZ!ChaTorH?ZenVexJ+PelDroN=TorZelQ/KruVanS",
    "FluxSolZelB!SarVexC?NoxKuvJ+ArcZanL=VorPloP/PelKroD|VorZinF",
    "VorFenTraD?TorPloF+ZenFenL=CelKriN/KelZelR|KelTruG:DaxTepH",
    "RiftKorVunF+FenKuvH=ArcMalN/NebTruP|SarTorT:ZorDroJ;PelMalL",
    "WarpVunKexH=DaxTepJ/CelZanP|QuaVexR:TorKuvV;KroVexN_SarTorP",
    "ApexZelDorJ/ZorDroL|NebKriR:PulPloT;FenZanX_MelFenR-VorZanT",
    "ParaTraVenL|PelMalN:QuaTruT;MagKuvV_DaxKriZ-KelKriV^TorZelX",
    "MetaKexFelN:KroVexP;PulVexV_SynTepX-ZorTruB^KruVanZ*PelKroB",
    "OmniDorTorP;SarTorR_MagPloX-FluxDroZ^PelZanD*VorZinD~KelTruF",
    "UltiVenMelR_MelFenT-FluxKuvZ^VorMalB*KroKriF~DaxTepF#ZorDroH"
];

function exponentialFormat(num, precision, mantissa = true) {
    let e = new Decimal(num.log10()).floor()
    let m = num.div(Decimal.pow(10, e))
    if (Number(m.toStringWithDecimalPlaces(precision)) >= 10) {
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
    n = Math.floor(n)
    if (n <= 0) return ""
    return STANDARD_ONES[n % 10] + STANDARD_TENS[Math.floor(n / 10) % 10] + STANDARD_HUNDREDS[Math.floor(n / 100) % 10]
}

function standardTier2(t) {
    t = Math.floor(t)
    if (t <= 0) return ""
    let low = standardTier1(t % 1000)
    let hi = Math.floor(t / 1000)
    if (hi === 0) return low

    let parts = []
    let idx = 1
    while (hi > 0 && idx < STANDARD_BIG.length) {
        let chunk = hi % 1000
        if (chunk > 0) {
            let prefix = chunk === 1 ? "" : standardTier1(chunk)
            parts.unshift(prefix + STANDARD_BIG[idx])
        }
        hi = Math.floor(hi / 1000)
        idx++
    }
    if (low) parts.push(low)
    return parts.join("-")
}

function getHyperPrefix(slogNum) {
    let minSlog = 3.301 // e1e100
    let maxSlog = 308   // F1e308
    if (slogNum < minSlog) return ""
    let progress = Math.min(1, Math.max(0, (slogNum - minSlog) / (maxSlog - minSlog)))
    let curved = Math.pow(progress, 0.35)
    let index = Math.min(HYPER_PREFIXES.length - 1, Math.floor(curved * HYPER_PREFIXES.length))
    return HYPER_PREFIXES[index]
}

function hyperFormat(decimal, precision) {
    let slog = new Decimal(decimal.slog())
    let slogNum = slog.toNumber()
    let prefix = getHyperPrefix(slogNum)
    let floorSlog = slog.floor()
    let mantissa = Decimal.pow(10, slog.sub(floorSlog))
    if (Number(mantissa.toStringWithDecimalPlaces(precision)) >= 10) {
        mantissa = decimalOne
        floorSlog = floorSlog.add(1)
    }
    let towerHeight = floorSlog.gte(10000)
        ? commaFormat(floorSlog, 0)
        : floorSlog.toStringWithDecimalPlaces(0)
    return mantissa.toStringWithDecimalPlaces(precision) + " " + prefix + " (F" + towerHeight + ")"
}
function standardFormat(decimal, precision) {
    let shortNames = ["", "K", "M", "B", "T", "Qa", "Qi", "Sx", "Sp", "Oc", "No"]
    let e = new Decimal(decimal.log10()).floor()
    let tier = e.div(3).floor()

    // Up to 999.99 No (tier < 11)
    if (tier.lt(11)) {
        let mantissa = decimal.div(Decimal.pow(10, tier.mul(3)))
        if (Number(mantissa.toStringWithDecimalPlaces(precision)) >= 1000) {
            mantissa = decimalOne
            tier = tier.add(1)
        }
        if (tier.lt(11)) {
            return mantissa.toStringWithDecimalPlaces(precision) + " " + shortNames[tier.toNumber()]
        }
    }

    // Exact JavaScript safe integer range for tier (up to 1e12 -> 10^(3e12))
    if (tier.lt(1e12)) {
        let mantissa = decimal.div(Decimal.pow(10, tier.mul(3)))
        if (Number(mantissa.toStringWithDecimalPlaces(precision)) >= 1000) {
            mantissa = decimalOne
            tier = tier.add(1)
        }
        if (tier.lt(1e12)) {
            return mantissa.toStringWithDecimalPlaces(precision) + " " + standardTier2(tier.sub(1).toNumber())
        }
    }

    // Tier 2 big suffixes (10^(3e12) up to 10^(3e303))
    let adjTier = tier.sub(1)
    let logTier = new Decimal(adjTier.log10()).floor()

    if (adjTier.lt("1e303")) {
        let exp3 = logTier.div(3).floor().toNumber()
        let base = Decimal.pow(1000, exp3)
        let lead = adjTier.div(base).floor().toNumber()
        let subExp3 = exp3 - 1
        let rem = adjTier.sub(Decimal.mul(lead, base))
        let subLead = subExp3 >= 0 ? rem.div(Decimal.pow(1000, subExp3)).floor().toNumber() : 0

        if (exp3 < STANDARD_BIG.length) {
            let p1 = (lead === 1 ? "" : standardTier1(lead)) + STANDARD_BIG[exp3]
            if (subExp3 >= 1 && subLead > 0) {
                let p2 = (subLead === 1 ? "" : standardTier1(subLead)) + STANDARD_BIG[subExp3]
                return p1 + "-" + p2
            }
            return p1
        }
    }

    // Tier 3 suffixes (Kla', Mga', Gig', etc. starting at tier >= 1e303 up to e1e100)
    let t3Index = logTier.sub(300).div(3).floor().toNumber()
    if (t3Index >= 1 && t3Index < STANDARD_TIER3.length) {
        let base = Decimal.pow(1000, t3Index + 100)
        let lead = adjTier.div(base).floor().toNumber()
        let remTier = adjTier.sub(Decimal.mul(lead, base))
        let subIndex = t3Index - 1
        let subLead = subIndex >= 1 ? remTier.div(Decimal.pow(1000, subIndex + 100)).floor().toNumber() : 0

        let prefix = lead === 1 ? "" : standardTier2(lead)
        let out = prefix + STANDARD_TIER3[t3Index]
        if (subIndex >= 1 && subLead > 0) {
            let subPrefix = subLead === 1 ? "" : standardTier2(subLead)
            out += "-" + subPrefix + STANDARD_TIER3[subIndex]
        }
        return out
    }

    return exponentialFormat(decimal, precision)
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

    // Only run slog() when decimal is already >= e1e100 (layer >= 2, or layer === 1 with mag >= 100)
    if (decimal.layer >= 2 || (decimal.layer === 1 && decimal.mag >= 100)) {
        let slog = new Decimal(decimal.slog())
        let slogVal = slog.toNumber()
        if (slogVal >= 3.301 && slogVal <= 308) {
            return hyperFormat(decimal, precision)
        }
        if (slogVal > 308) {
            if (slog.gte(1e6)) return "F" + format(slog.floor())
            else return Decimal.pow(10, slog.sub(slog.floor())).toStringWithDecimalPlaces(3) + "F" + commaFormat(slog.floor(), 0)
        }
    }

    if (decimal.gte(1e3)) return standardFormat(decimal, precision)
    if (decimal.gte(0.0001) || !small) return regularFormat(decimal, precision)
    if (decimal.eq(0)) return (0).toFixed(precision)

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
