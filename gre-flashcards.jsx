import React, { useState, useEffect, useCallback, useRef } from "react";

// ── 卡片資料（來自筆記本第一頁，已校對）────────────────────────────
const CARDS = [
  {
    word: "exemplary",
    pos: "adj.",
    zh: "模範的、典型的",
    def: "serving as an example, instance or illustration",
    syn: ["warning"],
  },
  {
    word: "fabricate",
    pos: "v.",
    zh: "羅織",
    def: "invent, create; to make up for the purpose of deception",
    syn: ["construct", "manufacture"],
  },
  {
    word: "dubious",
    pos: "adj.",
    zh: "可疑的、半信半疑的",
    def: "unsettled in opinion: doubtful; giving rise to uncertainty; questionable or suspect as to true nature or quality",
    syn: ["a dubious plan", "of doubtful promise or outcome", "the practice is of dubious legality"],
  },
  {
    word: "goad",
    pos: "v. / n.",
    zh: "刺激",
    def: "to incite or rouse as if with a goad (spur); to drive an animal with a goad (thorn)",
    syn: ["encourage", "egg on", "exhort", "nudge", "press", "prod", "prompt", "urge"],
  },
  {
    word: "epitomize",
    pos: "v.",
    zh: "作為…的典型",
    def: "to serve as the typical or ideal example of; to make or give an epitome of",
    syn: [],
  },
  {
    word: "epitome",
    pos: "n.",
    zh: "縮影、典型",
    def: "a typical or ideal example; a representative embodiment of a quality or class",
    syn: [],
  },
  {
    word: "subvert",
    pos: "v.",
    zh: "顛覆",
    def: "to overturn or overthrow from the foundation; to pervert or corrupt by an undermining of morals, allegiance or faith",
    syn: ["weaken", "ruin"],
  },
  {
    word: "pervert",
    pos: "v.",
    zh: "使墮落、曲解",
    def: "cause to turn aside: corrupt",
    syn: ["misdirect", "misuse", "misinterpret"],
  },
  {
    word: "undermining",
    pos: "n. / v.",
    zh: "暗中破壞、逐漸削弱",
    def: "the act of weakening or ruining something gradually",
    syn: ["weaken", "ruin"],
  },
  {
    word: "allegiance",
    pos: "n.",
    zh: "忠誠、效忠",
    def: "loyalty or commitment to a person, group, or cause",
    syn: [],
  },
  {
    word: "ecumenical",
    pos: "adj.",
    zh: "全基督教會的、普世的",
    def: "of, relating to, or representing the whole body of churches; promoting worldwide Christian unity or cooperation; worldwide or general in extent, influence, or application",
    syn: [],
  },
  {
    word: "parsimonious",
    pos: "adj.",
    zh: "吝嗇",
    def: "exhibiting or marked by parsimony; sparing, restrained",
    syn: [],
  },
  {
    word: "transitory",
    pos: "adj.",
    zh: "短暫的",
    def: "of brief duration: temporary; tending to pass away: not persistent",
    syn: [],
  },
  {
    word: "pastiche",
    pos: "n.",
    zh: "東拼西湊、混雜",
    def: "a hodgepodge of assorted things or styles drawn from various sources",
    syn: ["botch", "clutter", "collage", "crazy quilt", "farrago", "gallimaufry", "agglomeration", "alphabet soup", "assortment"],
  },
  {
    word: "exuberant",
    pos: "adj.",
    zh: "興高采烈的、繁盛的",
    def: "joyously unrestrained and enthusiastic; unrestrained or elaborate especially in style; produced in extreme abundance: plentiful; extreme or excessive in degree, size or extent",
    syn: ["effervescent", "frolicsome", "bouncy", "bubbly", "buoyant", "vivacious", "flamboyant", "high-spirited", "gamesome"],
  },
  // ── 第 2 頁 ──────────────────────────────────────────────
  {
    word: "intransigent",
    pos: "adj.",
    zh: "不妥協的、固執的",
    def: "unwilling to change one's view",
    syn: ["adamant", "adamantine", "bullheaded", "dogged", "hard", "hard-nosed"],
  },
  {
    word: "magnanimous",
    pos: "adj.",
    zh: "寬宏大量的",
    def: "generous",
    syn: ["big", "chivalrous", "elevated", "gallant", "great", "greathearted"],
  },
  {
    word: "revere",
    pos: "v.",
    zh: "尊崇、敬重",
    def: "to show devoted deferential honor to: regard as worthy of great honor",
    syn: ["adore", "deify", "glorify", "reverence", "venerate", "worship"],
  },
  {
    word: "apt",
    pos: "adj.",
    zh: "適切的、易於…的",
    def: "usually fitted or qualified; having a tendency: likely; ordinarily disposed: inclined; suited to a purpose; keenly intelligent or responsive",
    syn: ["given", "inclined", "prone", "tending"],
  },
  {
    word: "negligent",
    pos: "adj.",
    zh: "疏忽的",
    def: "careless, disregardful",
    syn: ["lax", "lazy", "neglectful", "neglecting", "remiss", "slack"],
  },
  {
    word: "derelict",
    pos: "adj.",
    zh: "玩忽職守的、廢棄的",
    def: "abandoned especially by the owner or occupant; failing to do what should be done: negligent",
    syn: [],
  },
  {
    word: "obviate",
    pos: "v.",
    zh: "避免、預防",
    def: "to anticipate and prevent (such as a situation) or make (an action) unnecessary",
    syn: ["avert", "forestall", "head off", "help", "preclude", "prevent", "stave off"],
  },
  {
    word: "straddle",
    pos: "v.",
    zh: "跨坐、騎跨",
    def: "to stand, sit or walk with the legs wide apart",
    syn: [],
  },
  {
    word: "discredit",
    pos: "v.",
    zh: "使丟臉、不信任",
    def: "to refuse to accept as true or accurate",
    syn: ["abase", "chasten", "cheapen", "debase", "degrade", "demean", "disgrace"],
  },
  {
    word: "obfuscate",
    pos: "v.",
    zh: "使模糊、混淆",
    def: "to throw into shadow; to make obscure; confuse",
    syn: ["becloud", "befog", "blur", "cloud", "confuse"],
  },
  {
    word: "abstruse",
    pos: "adj.",
    zh: "深奧難懂的",
    def: "difficult to comprehend",
    syn: ["arcane", "deep", "esoteric", "hermetic", "profound", "recondite", "perplexing"],
  },
  {
    word: "reiterate",
    pos: "v.",
    zh: "重申",
    def: "to state or do over again or repeatedly, sometimes with wearying effect",
    syn: [],
  },
  {
    word: "extol",
    pos: "v.",
    zh: "高度讚揚",
    def: "to praise highly: glorify",
    syn: ["bless", "carol", "celebrate", "emblazon", "exalt"],
  },
  {
    word: "malfeasance",
    pos: "n.",
    zh: "（公職）瀆職、不法行為",
    def: "wrongdoing or misconduct especially by a public official",
    syn: [],
  },
  {
    word: "partisan",
    pos: "n.",
    zh: "黨羽",
    def: "a firm adherent to a party or cause",
    syn: [],
  },
  {
    word: "sound",
    pos: "adj. / v.",
    zh: "穩固的、健全的；發出聲音",
    def: "solid, firm; to make a sound",
    syn: [],
  },
  // ── 第 3 頁 ──────────────────────────────────────────────
  {
    word: "laud",
    pos: "v.",
    zh: "讚揚、稱頌",
    def: "praise, extol",
    syn: ["acclaim", "accredit", "applaud", "cheer", "crack up", "hail", "praise", "salute", "tout"],
  },
  {
    word: "prosecution",
    pos: "n.",
    zh: "起訴、檢方",
    def: "the act or process of prosecuting; the party by whom criminal proceedings are instituted or conducted; (obsolete) pursuit",
    syn: [],
  },
  {
    word: "quadrant",
    pos: "n.",
    zh: "四分之一圓周；象限",
    def: "a quarter of a circle's circumference; a sector",
    syn: [],
  },
  {
    word: "nullify",
    pos: "v.",
    zh: "使無效、廢除",
    def: "to make null; to make of no value or consequence",
    syn: [],
  },
  {
    word: "disprove",
    pos: "v.",
    zh: "反駁、證明為假",
    def: "to prove to be false or wrong: refute",
    syn: ["refute"],
  },
  {
    word: "recondite",
    pos: "adj.",
    zh: "深奧難懂的",
    def: "difficult or impossible for one of ordinary understanding or knowledge to comprehend: deep; of, relating to, or dealing with something little known or obscure; hidden from sight: concealed",
    syn: [],
    duplicate: true,
  },
  {
    word: "spurious",
    pos: "adj.",
    zh: "假的、偽造的",
    def: "outwardly similar or corresponding to something without having its genuine qualities: false; of falsified or erroneously attributed origin: forged; of a deceitful nature or quality; born to parents not married to each other",
    syn: [],
  },
  {
    word: "warp",
    pos: "v. / n.",
    zh: "扭曲、變形",
    def: "to distort; distortion",
    syn: ["distort", "distortion"],
  },
  {
    word: "distend",
    pos: "v.",
    zh: "膨脹、撐大",
    def: "to expand, swell",
    syn: ["expand", "swell"],
  },
  {
    word: "cave in",
    pos: "v. (phr.)",
    zh: "塌陷；屈服、讓步",
    def: "to fall down or in as a result of physical pressure; to give up and cease resistance (as to a liking or temptation)",
    syn: [],
  },
  {
    word: "acquisitiveness",
    pos: "n.",
    zh: "貪求、占有欲",
    def: "strongly desirous of acquiring and possessing",
    syn: [],
  },
  {
    word: "obsequious",
    pos: "adj.",
    zh: "逢迎的、諂媚的",
    def: "obedient or attentive to an excessive or servile degree",
    syn: ["fawning"],
    notes: "諧音記憶：obse → 歐巴",
  },
  {
    word: "sequacious",
    pos: "adj.",
    zh: "順從的、缺乏獨創性的",
    def: "intellectually servile; ready to follow others without independent thought",
    syn: [],
    notes: "記憶聯想：跟隨很多的",
  },
  {
    word: "assiduous",
    pos: "adj.",
    zh: "勤勉的、專心的",
    def: "showing great care, attention, and effort; diligent",
    syn: ["sedulous"],
    notes: "記憶聯想：坐很久的 → 非常用功 → 勤勉的",
  },
  {
    word: "dissemble",
    pos: "v.",
    zh: "隱藏、掩飾",
    def: "to hide one's true feelings or intentions; to disguise or conceal",
    syn: ["dissimulate"],
  },
  {
    word: "deciduous",
    pos: "adj.",
    zh: "落葉的",
    def: "(of trees) shedding leaves annually; falling off or shed at a particular season or stage of growth",
    syn: [],
    notes: "對照字：別跟 assiduous 搞混",
  },
  // ── 第 4 頁 ──────────────────────────────────────────────
  {
    word: "placid",
    pos: "adj.",
    zh: "平靜的、沉著的",
    def: "serenely free of interruption or disturbance",
    syn: ["calm", "collected", "composed", "cool", "coolheaded", "equal", "level", "limpid", "peaceful"],
  },
  {
    word: "skittish",
    pos: "adj.",
    zh: "易受驚的、善變的",
    def: "lively or frisky in action: capricious; variable, fluctuating; easily frightened: restive; coy; bashful, socially shy or timid: diffident; marked by extreme caution: wary",
    syn: [],
    notes: "☆ 重點義項：easily frightened（易受驚的）",
  },
  {
    word: "circumscribe",
    pos: "v.",
    zh: "限制、約束",
    def: "to constrict the range or activity of definitely and clearly: limit",
    syn: ["limit"],
  },
  {
    word: "indecorous",
    pos: "adj.",
    zh: "不得體的、失禮的",
    def: "conflicting with accepted standards of good conduct or good taste",
    syn: ["amiss", "graceless", "improper", "inapposite", "inappropriate", "inapt", "incongruous", "unseemly"],
  },
  {
    word: "posthumous",
    pos: "adj.",
    zh: "死後的、遺作的",
    def: "published after the death of the author",
    syn: [],
  },
  {
    word: "reclusive",
    pos: "adj.",
    zh: "隱居的、遁世的",
    def: "marked by withdrawal from society: solitary",
    syn: ["solitary"],
  },
  {
    word: "effusive",
    pos: "adj.",
    zh: "情感洋溢的、誇張的",
    def: "marked by the expression of great or excessive emotion",
    syn: [],
  },
  {
    word: "adhere to",
    pos: "v. (phr.)",
    zh: "緊附、堅持遵守",
    def: "to hold fast or stick by or as if by gluing, suction, grasping or fusing",
    syn: ["cleave", "cling", "new", "stick"],
  },
  {
    word: "disparage",
    pos: "v.",
    zh: "貶低、輕視",
    def: "to speak slightingly about (sb./sth.): to belittle the importance or value of (sb./sth.)",
    syn: ["bad-mouth", "belittle", "cry down", "decry", "denigrate", "depreciate", "derogate", "diminish"],
  },
  {
    word: "inure",
    pos: "v.",
    zh: "使習慣（於不快之事）",
    def: "to accustom to accept something undesirable; to become of advantage",
    syn: ["fortify", "harden", "indurate", "season", "steel", "strengthen", "toughen"],
  },
  {
    word: "ameliorate",
    pos: "v.",
    zh: "改善、改良",
    def: "to make better or more tolerable; to grow better",
    syn: ["amend", "better", "enhance", "enrich", "help", "improve", "meliorate", "perfect"],
  },
  {
    word: "counterpoint",
    pos: "n.",
    zh: "對立面、對照",
    def: "an opposite position or standpoint",
    syn: [],
  },
  {
    word: "recalcitrant",
    pos: "adj.",
    zh: "不服管教的、頑抗的",
    def: "obstinately defiant of authority or restraint",
    syn: ["balky", "contrary", "contumacious", "defiant", "disobedient", "froward"],
  },
  {
    word: "perspicacious",
    pos: "adj.",
    zh: "敏銳的、有洞察力的",
    def: "having a ready insight into and understanding of things: discerning",
    syn: ["behold", "catch", "descry", "distinguish", "espy", "eye", "look"],
  },
  {
    word: "discriminating",
    pos: "adj.",
    zh: "有眼光的、有辨別力的",
    def: "showing insight or understanding; discerning",
    syn: [],
  },
  // ── 第 5 頁 ──────────────────────────────────────────────
  {
    word: "understated",
    pos: "adj.",
    zh: "樸素的、低調的",
    def: "presented or expressed in a subtle and effective way; restrained",
    syn: [],
  },
  {
    word: "hyperbolize",
    pos: "v.",
    zh: "誇張",
    def: "to exaggerate; to use hyperbole",
    syn: [],
  },
  {
    word: "undercut",
    pos: "v.",
    zh: "削弱",
    def: "to weaken or undermine; to offer at a lower price",
    syn: [],
  },
  {
    word: "deference",
    pos: "n.",
    zh: "尊敬、順從",
    def: "humble submission and respect",
    syn: ["deferential"],
  },
  {
    word: "lax",
    pos: "adj.",
    zh: "鬆散的、不嚴厲的",
    def: "not sufficiently strict, severe, or careful",
    syn: [],
    notes: "聯想：lax + foreman（工頭/監工）→ lax control（鬆散的監管）",
  },
  {
    word: "tactless",
    pos: "adj.",
    zh: "不得體的、不圓融的",
    def: "having or showing a lack of skill in dealing with others",
    syn: [],
  },
  {
    word: "impolitic",
    pos: "adj.",
    zh: "不明智的",
    def: "failing to possess or display prudence: unwise",
    syn: ["unwise"],
  },
  {
    word: "malign",
    pos: "adj.",
    zh: "惡意的",
    def: "evil in nature, influence, or effect: malignant",
    syn: ["malignant"],
  },
  {
    word: "deft",
    pos: "adj.",
    zh: "靈巧的、熟練的",
    def: "neat and skillful in movement or action",
    syn: [],
  },
  {
    word: "quirky",
    pos: "adj.",
    zh: "古怪有趣的",
    def: "characterized by peculiar or unexpected traits",
    syn: [],
  },
  {
    word: "preeminent",
    pos: "adj.",
    zh: "傑出的、著名的",
    def: "surpassing all others: very distinguished",
    syn: [],
  },
  {
    word: "maladroit",
    pos: "adj.",
    zh: "笨拙的",
    def: "lacking skill, cleverness, or resourcefulness in handling situations: inept",
    syn: ["inept"],
  },
  {
    word: "galvanize",
    pos: "v.",
    zh: "激勵、對…產生重大影響",
    def: "to stimulate or shock with or as if with an electric current; to spur into action",
    syn: [],
    notes: "字源：來自「以電流刺激」",
  },
  {
    word: "beguile",
    pos: "v.",
    zh: "欺騙、誘騙",
    def: "to deceive or charm by cunning or wiles",
    syn: [],
  },
  {
    word: "impetuous",
    pos: "adj.",
    zh: "衝動的",
    def: "marked by impulsive vehemence or passion",
    syn: ["impulsive"],
  },
  {
    word: "plod",
    pos: "v.",
    zh: "辛苦而單調地工作",
    def: "to work laboriously and monotonously; to walk heavily or slowly",
    syn: ["drudge"],
    notes: "字源：來自「步伐沉重地走路」",
  },
  {
    word: "sporadic",
    pos: "adj.",
    zh: "零星的、偶發的",
    def: "occurring occasionally, singly, or in scattered instances",
    syn: [],
  },
  {
    word: "latitude",
    pos: "n.",
    zh: "自由",
    def: "freedom of action or choice",
    syn: [],
  },
  {
    word: "pugnacious",
    pos: "adj.",
    zh: "好鬥的",
    def: "having a quarrelsome or combative nature",
    syn: [],
  },
  {
    word: "caricature",
    pos: "v.",
    zh: "誇張扭曲（地描繪）",
    def: "to represent in an exaggerated or distorted manner",
    syn: ["burlesque"],
  },
  {
    word: "lament",
    pos: "v.",
    zh: "哀悼、悲嘆",
    def: "to mourn aloud; to express sorrow or regret",
    syn: ["mourn"],
  },
  {
    word: "collude",
    pos: "v.",
    zh: "共謀、串通",
    def: "to conspire or cooperate secretly for a deceitful purpose",
    syn: ["conspire", "plot"],
  },
  {
    word: "propagate",
    pos: "v.",
    zh: "傳播（知識、理念）",
    def: "to spread or promote widely; to cause to multiply",
    syn: ["publicize"],
  },
  {
    word: "dismantle",
    pos: "v.",
    zh: "排除、廢除（原指拆除）",
    def: "to take apart; to destroy the integrity or functioning of",
    syn: [],
  },
  {
    word: "grotesque",
    pos: "adj.",
    zh: "奇形怪狀的",
    def: "comically or repulsively ugly or distorted",
    syn: [],
  },
  {
    word: "grandiosity",
    pos: "n.",
    zh: "（心理）自認宏偉",
    def: "an exaggerated sense of one's own importance or grandeur",
    syn: ["brilliance", "inflation"],
  },
  {
    word: "grandiloquence",
    pos: "n.",
    zh: "（語言）誇張的表達風格",
    def: "a lofty, extravagantly colorful, pompous style of speech or writing",
    syn: ["magniloquence"],
  },
  {
    word: "magniloquence",
    pos: "n.",
    zh: "豪言壯語、大言不慚",
    def: "a lofty and extravagant manner of speaking or writing",
    syn: ["grandiloquence"],
  },
  {
    word: "eccentric",
    pos: "adj.",
    zh: "怪異的，古怪的；異乎尋常的",
    def: "strange or unusual, sometimes in a humorous way",
    syn: ["bizarre", "outlandish(disapproving)"],
  },
  {
    word: "asymmetric",
    pos: "adj.",
    zh: "不對稱的；不勻稱的",
    def: "Unequal in effect or impact",
    syn: [],
  },
  {
    word: "substantial",
    pos: "adj.",
    zh: "大的；可觀的；價值巨大的；重大的",
    def: "(1) Large in amount, size or number (2) strongly made (3) enough to satisfy hunger",
    syn: [],
  },
  {
    word: "inflict",
    pos: "v.",
    zh: "使遭受；使承受",
    def: "(1) To give by or as if by striking (2) to cause (sth. Unpleasant) to be endured",
    syn: [],
  },
  {
    word: "compel",
    pos: "v.",
    zh: "強迫；逼迫；迫使",
    def: "Forcing a change in existing behavior",
    syn: [],
  },
  {
    word: "erode",
    pos: "v.",
    zh: "侵蝕；腐蝕；磨損",
    def: "gradually weakening",
    syn: [],
  },
  {
    word: "inadvertently",
    pos: "adv.",
    zh: "無意地",
    def: "without intending to",
    syn: [],
  },
  {
    word: "unilateral",
    pos: "adj.",
    zh: "單邊的;單方的",
    def: "acting alone, without others",
    syn: ["Uni-lateral"],
  },
  {
    word: "cumulative",
    pos: "adj.",
    zh: "累積的；漸增的",
    def: "Building up over time",
    syn: ["Accumulative"],
  },
  {
    word: "insulate",
    pos: "v.",
    zh: "使隔熱；使隔音；使絕緣",
    def: "Protect from outside effect",
    syn: [],
  },
  {
    word: "stigmatize",
    pos: "v.",
    zh: "使背負惡名，侮辱",
    def: "Labeling something as disgraced",
    syn: [],
  },
  {
    word: "haphazardly",
    pos: "adv.",
    zh: "無秩序地;無計劃地，隨意地",
    def: "Without plan or order",
    syn: [],
  },
  {
    word: "vacillation",
    pos: "n.",
    zh: "動搖",
    def: "wavering, indecision",
    syn: ["dithering", "irresolute"],
  },
  {
    word: "catalytic",
    pos: "adj.",
    zh: "催化的",
    def: "causing or accelerating a reaction",
    syn: [],
  },
  {
    word: "mitigate",
    pos: "v.",
    zh: "緩和的，減輕的",
    def: "making something less harmful, unpleasant, or bad",
    syn: [],
  },
  {
    word: "recoil",
    pos: "v.",
    zh: "(1)彈回，跳回；產生反作用 (2) 退卻；畏縮；退縮 (3) 報應(+on)；回報",
    def: "(1) to move back because of fear or disgust (= dislike or disapproval) (2) to refuse to accept an idea or principle, feeling strong dislike or disapproval",
    syn: [],
  },
  {
    word: "formidable",
    pos: "adj.",
    zh: "(1) 可怕的、令人畏懼的 (2) 難以克服的、難對付的 (3) 巨大的、傑出的",
    def: "causing you to have fear or respect for something or someone because that thing or person is large, powerful, or difficult",
    syn: [],
  },
  {
    word: "conspicuously",
    pos: "adv.",
    zh: "顯著地；超群地",
    def: "in a way that is conspicuous (= noticeable)",
    syn: ["Simply", "apparently"],
  },
  {
    word: "fungible",
    pos: "adj.",
    zh: "可替代的",
    def: "(of goods or assets) interchangeable with other individual goods/assets of the same type",
    syn: [],
  },
  {
    word: "consolidate",
    pos: "v.",
    zh: "(1) 鞏固的 (2) 團結的；統一的",
    def: "made strong or secure; combined into a single more effective unit",
    syn: [],
  },
  {
    word: "indiscriminate",
    pos: "adj.",
    zh: "不加思考的，未加計劃的，任意的（尤指帶來不良後果）",
    def: "not showing careful choice or planning, especially so that harm results",
    syn: [],
  },
  {
    word: "emblematic",
    pos: "adj.",
    zh: "象徵的;可當標誌的",
    def: "[formal] Representing a particular person, group, or idea",
    syn: [],
  },
  {
    word: "prescient",
    pos: "adj.",
    zh: "有預知能力的",
    def: "having or showing knowledge of events before they take place; foresighted",
    syn: ["foresighted"],
  },
  {
    word: "ignominious",
    pos: "adj.",
    zh: "（尤指事件或行為）恥辱的，丟臉的",
    def: "[literary] (especially of events or behavior) embarrassing because of being a complete failure",
    syn: [],
    notes: "+ defeat/failure/retreat",
  },
  {
    word: "pyrrhic",
    pos: "adj.",
    zh: "得不償失的勝利",
    def: "relating to a victory that is not worth winning because the winner has lost so much in winning it",
    syn: [],
  },
  {
    word: "Sisyphean",
    pos: "adj.",
    zh: "西西弗斯式的，艱苦而無盡頭的，徒勞的",
    def: "used to describe a task that can never be completed",
    syn: [],
  },
  {
    word: "sycophantic",
    pos: "adj.",
    zh: "阿諛奉承的，諂媚的",
    def: "[Formal disapproving] (of a person or of behavior) praising people in authority in a way that is not sincere, usually in order to get some advantages from them",
    syn: [],
  },
  {
    word: "provisional",
    pos: "adj.",
    zh: "暫時的",
    def: "for the present time but likely to change; temporary",
    syn: [],
    notes: "provisional agreement = 暫時同意",
  },
  {
    word: "construe",
    pos: "v.",
    zh: "將…理解為;把…解釋為",
    def: "To understand the meaning, especially of other people’s actions, and statements, in a particular way",
    syn: [],
  },
  {
    word: "acrimonious",
    pos: "adj.",
    zh: "激烈的；尖刻的；充滿火藥味的",
    def: "Full of anger, arguments, and bad feeling bitter/hostile",
    syn: [],
  },
  {
    word: "inveterate",
    pos: "adj.",
    zh: "積習難改的說謊者／難以自拔的賭徒（等等）",
    def: "someone who does something very often and cannot stop doing it",
    syn: [],
  },
  {
    word: "repudiate",
    pos: "v.",
    zh: "拒絕，不接受;否認;批駁",
    def: "[usually disapproving] to refuse to accept something or someone as true, good, or reasonable",
    syn: [],
  },
  {
    word: "expurgated",
    pos: "adj.",
    zh: "刪改過的(去除冒犯內容)",
    def: "(of a piece of writing) with parts considered offensive removed",
    syn: [],
  },
  {
    word: "perfunctory",
    pos: "adj.",
    zh: "草率的；馬虎的；敷衍的",
    def: "done quickly, without taking care or interest",
    syn: [],
  },
  {
    word: "diffident",
    pos: "adj.",
    zh: "羞怯的，怯生生的",
    def: "shy and not confident of your abilities",
    syn: [],
    duplicate: true,
  },
  {
    word: "parsimony",
    pos: "n.",
    zh: "吝嗇，小氣",
    def: "the quality of not being willing to spend money or to give or use a lot of something",
    syn: [],
  },
  {
    word: "inviolable",
    pos: "adj.",
    zh: "不容侵犯的;無法破壞的;不容置疑的，神聖的",
    def: "that must be respected and not removed or ignored; untouchable",
    syn: ["impregnable"],
    notes: "In-violate-able",
  },
  {
    word: "recalcitrant",
    pos: "adj.",
    zh: "（人）不守規章的，桀驁不馴的；（動物）不馴服的",
    def: "(of a person) unwilling to obey orders or to do what should be done, or (of an animal) refusing to be controlled",
    syn: [],
    duplicate: true,
  },
  {
    word: "dispel",
    pos: "v.",
    zh: "消除（恐懼）；掃除（疑慮）；打消（錯誤念頭）",
    def: "to remove fears, doubts, and false ideas, usually by proving them wrong or unnecessary",
    syn: [],
  },
  {
    word: "paradoxically",
    pos: "adv.",
    zh: "似乎互相抵觸地，看似互爲矛盾地",
    def: "in a way that seems impossible or difficult to understand because of containing two opposite facts or characteristics",
    syn: [],
  },
  {
    word: "reinforce",
    pos: "v.",
    zh: "加固；使更結實",
    def: "to make something stronger",
    syn: ["consolidate"],
  },
  {
    word: "sophistry",
    pos: "n.",
    zh: "似是而非的推論，詭辯術",
    def: "the clever use of arguments that seem true but are really false, in order to deceive people",
    syn: ["spin"],
  },
  {
    word: "equivocation",
    pos: "n.",
    zh: "含糊其辭;模棱兩可",
    def: "deliberately(intentionally) being ambiguious/vauge",
    syn: [],
  },
  {
    word: "obfuscation",
    pos: "n.",
    zh: "（故意的）混淆",
    def: "Make things deliberately unclear",
    syn: [],
  },
  {
    word: "arbitrary",
    pos: "adj.",
    zh: "任意的；隨機的；隨心所欲的",
    def: "based on chance rather than being planned or based on reason",
    syn: ["random"],
    notes: "arbitrary decision-making",
  },
  {
    word: "precipitate",
    pos: "adj. / v.",
    zh: "倉促的；輕率的",
    def: "hasty/rash (same as impulsive)",
    syn: ["impulsive"],
  },
  {
    word: "extemporaneous",
    pos: "adj.",
    zh: "即興的;無準備的;即席的",
    def: "done or said without any preparation or thought; improvised/spontaneous",
    syn: [],
  },
  {
    word: "deterrence",
    pos: "n.",
    zh: "制止；嚇阻",
    def: "the action or fact of deterring people from doing something",
    syn: [],
  },
  {
    word: "opaque",
    pos: "adj.",
    zh: "不透明的；難懂的",
    def: "impenetrably unclear",
    syn: [],
  },
  {
    word: "elixir",
    pos: "n.",
    zh: "（通常爲液體的）萬靈藥，靈丹妙藥，長生不老藥",
    def: "a substance, usually a liquid, with a magical power to cure, improve, or preserve something",
    syn: [],
  },
  {
    word: "bane",
    pos: "n.",
    zh: "禍根",
    def: "a source of harm or ruin; curse",
    syn: ["curse", "scourge"],
  },
  {
    word: "inoculate",
    pos: "v.",
    zh: "給…接種，給…作預防注射",
    def: "to graft by budding; insert a bud or germ in, as a tree or plant, for propagation",
    syn: [],
  },
  {
    word: "eradicate",
    pos: "v.",
    zh: "根除;消滅;杜絕",
    def: "to completely destroy",
    syn: [],
  },
  {
    word: "desiccate",
    pos: "v.",
    zh: "使乾燥",
    def: "to dry out completely",
    syn: [],
  },
  {
    word: "disservice",
    pos: "n.",
    zh: "有害行爲；損害，危害（幫倒忙的行為）",
    def: "an action that harms something or someone",
    syn: [],
  },
  {
    word: "posit",
    pos: "v.",
    zh: "假想，設想",
    def: "to suggest something as a basic fact or principle from which a further idea is formed or developed",
    syn: [],
  },
  {
    word: "postulate",
    pos: "v. / n.",
    zh: "假設；要求",
    def: "demand, claim",
    syn: [],
  },
  {
    word: "calamity",
    pos: "n.",
    zh: "災禍；大災難",
    def: "a serious accident or bad event causing damage or suffering",
    syn: [],
  },
  {
    word: "at first blush",
    pos: "phr.",
    zh: "乍看之下",
    def: "at first impression",
    syn: [],
  },
  {
    word: "implicate",
    pos: "v.",
    zh: "牽連，涉及",
    def: "culpably(deserving blame) involved",
    syn: [],
  },
  {
    word: "absolve",
    pos: "v.",
    zh: "（尤指宗教或法律上）為（某人）解罪;赦免（某人）的罪;宣告（某人）無罪;免除（某人）的責任",
    def: "(especially in religion or law) to free someone from guilt, blame, or responsibility for something",
    syn: [],
  },
  {
    word: "beholden to",
    pos: "adj. (phr.)",
    zh: "受惠於；感激的；欠人情的",
    def: "obliged; bound in gratitude; indebted; held by obligation",
    syn: [],
  },
  {
    word: "predilection",
    pos: "n.",
    zh: "偏愛",
    def: "a strong liking",
    syn: [],
  },
  {
    word: "chortle",
    pos: "v.",
    zh: "咯咯笑",
    def: "to chuckle, laugh merrily, often in a breathy, muffled way",
    syn: [],
  },
  {
    word: "didactic",
    pos: "adj.",
    zh: "教誨意味過重的",
    def: "instructive, especially excessively (overly) so",
    syn: [],
  },
  {
    word: "decorous",
    pos: "adj.",
    zh: "得體的；合宜的",
    def: "characterized by good taste in manners and conduct",
    syn: [],
    notes: "decorate",
  },
  {
    word: "recondite",
    pos: "adj.",
    zh: "深奧難懂的",
    def: "difficult to penetrate; incomprehensible to one of ordinary understanding or knowledge",
    syn: [],
    duplicate: true,
  },
  {
    word: "dictatorial",
    pos: "adj.",
    zh: "獨裁的",
    def: "expecting unquestioning obedience; characteristic of an absolute ruler",
    syn: [],
  },
  {
    word: "querulous",
    pos: "adj.",
    zh: "愛抱怨的",
    def: "habitually complaining",
    syn: [],
  },
  {
    word: "bucolic",
    pos: "adj.",
    zh: "田園的",
    def: "relating to the pleasant aspects of country life",
    syn: [],
  },
  {
    word: "rustic",
    pos: "adj.",
    zh: "鄉村的；粗野的",
    def: "characteristic of rural life; awkwardly simple and provincial",
    syn: ["rural"],
  },
  {
    word: "dogmatic",
    pos: "adj.",
    zh: "武斷的",
    def: "highly opinionated; not accepting that one's own beliefs may not be correct",
    syn: [],
  },
  {
    word: "diffident",
    pos: "adj.",
    zh: "缺乏自信的",
    def: "modest, reserved, lacking self-confidence",
    syn: [],
  },
  {
    word: "germane",
    pos: "adj.",
    zh: "切題的",
    def: "relevant and appropriate",
    syn: [],
  },
  {
    word: "aesthete",
    pos: "n.",
    zh: "審美家",
    def: "one who professes great sensitivity to the beauty of art and nature",
    syn: [],
  },
];

const STORE_KEY = "gre_notebook_p1_progress";
const SETTINGS_KEY = "gre_notebook_settings";

export default function App() {
  const [order, setOrder] = useState(() => CARDS.map((_, i) => i));
  const [pos, setPos] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [status, setStatus] = useState({}); // index -> "known" | "review"
  const [loaded, setLoaded] = useState(false);
  const [pressed, setPressed] = useState(null); // "known" | "review" | null
  const [rateMode, setRateMode] = useState("swipe"); // "button" | "swipe" | "both"
  const [sortMode, setSortMode] = useState("original"); // "original" | "newest" | "oldest"
  const [dragX, setDragX] = useState(0); // 滑動位移
  const [leaving, setLeaving] = useState(null); // "known" | "review" 飛出方向
  const [complete, setComplete] = useState(null); // null | "all-rated" | "all-known"
  const dragStart = useRef(null);
  const liveRef = useRef(null);

  // 載入進度與設定
  useEffect(() => {
    (async () => {
      try {
        const res = await window.storage.get(STORE_KEY);
        if (res && res.value) setStatus(JSON.parse(res.value));
      } catch (e) {
        // 第一次使用、無紀錄，照常開始
      }
      try {
        const s = await window.storage.get(SETTINGS_KEY);
        if (s && s.value) {
          const obj = JSON.parse(s.value);
          if (obj.rateMode) setRateMode(obj.rateMode);
          if (obj.sortMode) setSortMode(obj.sortMode);
        }
      } catch (e) {
        // 無設定紀錄
      }
      setLoaded(true);
    })();
  }, []);

  const persistSettings = useCallback(async (next) => {
    try {
      await window.storage.set(SETTINGS_KEY, JSON.stringify(next));
    } catch (e) {
      // 儲存失敗不阻斷
    }
  }, []);

  const persist = useCallback(async (next) => {
    try {
      await window.storage.set(STORE_KEY, JSON.stringify(next));
    } catch (e) {
      // 儲存失敗不阻斷練習
    }
  }, []);

  const cardIdx = order[pos];
  const card = CARDS[cardIdx];

  const go = useCallback((delta) => {
    setFlipped(false);
    setPos((p) => {
      const n = p + delta;
      if (n < 0) return 0;
      if (n > order.length - 1) return order.length - 1;
      return n;
    });
  }, [order.length]);

  const rate = useCallback((value) => {
    setPressed(value);
    const next = { ...status, [cardIdx]: value };
    setStatus(next);
    persist(next);
    if (liveRef.current) {
      liveRef.current.textContent =
        value === "known" ? `${card.word} 標記為已熟` : `${card.word} 標記為待複習`;
    }
    // 檢查是否完成
    const total = CARDS.length;
    const ratedCount = Object.keys(next).length;
    const knownCount = Object.values(next).filter((s) => s === "known").length;
    const isLast = pos >= order.length - 1;

    setTimeout(() => {
      setPressed(null);
      setDragX(0);
      setLeaving(null);
      if (knownCount === total) {
        setComplete("all-known");
      } else if (ratedCount === total && isLast) {
        setComplete("all-rated");
      } else {
        go(1);
      }
    }, 280);
  }, [cardIdx, card, persist, go, status, pos, order.length]);

  const shuffle = useCallback(() => {
    const a = CARDS.map((_, i) => i);
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    setOrder(a);
    setPos(0);
    setFlipped(false);
  }, []);

  const reviewOnly = useCallback(() => {
    // 未熟，或標了星號的重複字（即使已熟也要留著多練）
    const due = CARDS
      .map((_, i) => i)
      .filter((i) => status[i] !== "known" || CARDS[i].duplicate);
    if (due.length === 0) return;
    setOrder(due);
    setPos(0);
    setFlipped(false);
  }, [status]);

  const resetAll = useCallback(() => {
    setStatus({});
    persist({});
    setOrder(CARDS.map((_, i) => i));
    setPos(0);
    setFlipped(false);
  }, [persist]);

  const applySort = useCallback((mode) => {
    setSortMode(mode);
    persistSettings({ rateMode, sortMode: mode });
    let a = CARDS.map((_, i) => i);
    if (mode === "newest") a = a.reverse();      // 最後加入的在前
    // "oldest" / "original" 都是加入順序（第1頁→第4頁）
    setOrder(a);
    setPos(0);
    setFlipped(false);
  }, [persistSettings, rateMode]);

  const changeRateMode = useCallback((mode) => {
    setRateMode(mode);
    persistSettings({ rateMode: mode, sortMode });
  }, [persistSettings, sortMode]);

  // 鍵盤操作
  useEffect(() => {
    const onKey = (e) => {
      if (complete) {
        if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setComplete(null);
        }
        return;
      }
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.key === "ArrowRight") {
        go(1);
      } else if (e.key === "ArrowLeft") {
        go(-1);
      } else if (e.key === "1" || e.key.toLowerCase() === "j") {
        rate("review");
      } else if (e.key === "2" || e.key.toLowerCase() === "k") {
        rate("known");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, rate, complete]);

  // 滑動手勢（左滑=待複習，右滑=已熟）
  const onPointerDown = useCallback((e) => {
    if (rateMode === "button") return;
    dragStart.current = e.clientX ?? (e.touches && e.touches[0].clientX);
  }, [rateMode]);

  const onPointerMove = useCallback((e) => {
    if (dragStart.current == null) return;
    const x = e.clientX ?? (e.touches && e.touches[0].clientX);
    setDragX(x - dragStart.current);
  }, []);

  const onPointerUp = useCallback(() => {
    if (dragStart.current == null) return;
    const threshold = 90;
    if (dragX > threshold) {
      setLeaving("known");
      rate("known");
    } else if (dragX < -threshold) {
      setLeaving("review");
      rate("review");
    } else {
      setDragX(0); // 沒過門檻，彈回
    }
    dragStart.current = null;
  }, [dragX, rate]);

  const knownCount = Object.values(status).filter((s) => s === "known").length;
  const reviewCount = Object.values(status).filter((s) => s === "review").length;
  const curStatus = status[cardIdx];

  if (!loaded) {
    return (
      <div style={S.shell}>
        <div style={{ color: INK, opacity: 0.5, fontFamily: BODY }}>載入進度…</div>
      </div>
    );
  }

  return (
    <div style={S.shell}>
      <style>{CSS}</style>

      <header style={S.header}>
        <div style={S.eyebrow}>筆記本 · GRE 生字</div>
        <div style={S.counts}>
          <span style={{ color: RED }}>{knownCount}</span> 已熟 ·{" "}
          <span style={{ color: INK, opacity: 0.6 }}>{reviewCount}</span> 待複習 ·{" "}
          共 {CARDS.length}
        </div>
      </header>

      <div style={S.progressTrack}>
        <div style={{ ...S.progressFill, width: `${(knownCount / CARDS.length) * 100}%` }} />
      </div>

      {/* 工具列 */}
      <div style={S.tools}>
        <button className="tool" onClick={shuffle}>洗牌</button>
        <button className="tool" onClick={reviewOnly} disabled={knownCount === 0 && !CARDS.some((c) => c.duplicate)}>
          只練未熟 ⭐
        </button>
        <button className="tool tool-reset" onClick={resetAll}>清除進度</button>
      </div>

      {/* 設定列：排序 + 評分方式 */}
      <div style={S.settingsRow}>
        <div style={S.segWrap}>
          <span style={S.segLabel}>排序</span>
          {[["original", "預設"], ["newest", "最新"], ["oldest", "最舊"]].map(([m, label]) => (
            <button
              key={m}
              className={`seg ${sortMode === m ? "seg-on" : ""}`}
              onClick={() => applySort(m)}
            >
              {label}
            </button>
          ))}
        </div>
        <div style={S.segWrap}>
          <span style={S.segLabel}>評分</span>
          {[["swipe", "左右滑"], ["button", "按鈕"], ["both", "兩者"]].map(([m, label]) => (
            <button
              key={m}
              className={`seg ${rateMode === m ? "seg-on" : ""}`}
              onClick={() => changeRateMode(m)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <main style={S.stage}>
        <button
          aria-label="上一張"
          onClick={() => go(-1)}
          disabled={pos === 0}
          style={{ ...S.arrow, opacity: pos === 0 ? 0.2 : 0.7 }}
        >
          ‹
        </button>

        <div
          className="card"
          key={cardIdx}
          onClick={() => { if (Math.abs(dragX) < 6) setFlipped((f) => !f); }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerLeave={onPointerUp}
          role="button"
          tabIndex={0}
          aria-label={`卡片 ${pos + 1} / ${order.length}，${flipped ? "顯示定義" : "顯示單字"}，點擊翻面`}
          style={{
            transform: leaving
              ? `translateX(${leaving === "known" ? 600 : -600}px) rotate(${leaving === "known" ? 18 : -18}deg)`
              : `translateX(${dragX}px) rotate(${dragX * 0.03}deg)`,
            transition: dragStart.current != null ? "none" : "transform 0.3s ease",
            touchAction: "pan-y",
          }}
        >
          {/* 滑動方向提示 */}
          {rateMode !== "button" && dragX < -30 && (
            <div className="swipe-badge swipe-left">待複習</div>
          )}
          {rateMode !== "button" && dragX > 30 && (
            <div className="swipe-badge swipe-right">已熟</div>
          )}
          <div className={`card-inner ${flipped ? "is-flipped" : ""}`}>
            {/* 正面 */}
            <div className="card-face card-front">
              {card.duplicate && (
                <span className="star" title="單字本中重複出現" aria-label="重複字">★</span>
              )}
              {curStatus && (
                <span style={{ ...S.badge, ...(curStatus === "known" ? S.badgeKnown : S.badgeReview) }}>
                  {curStatus === "known" ? "已熟" : "待複習"}
                </span>
              )}
              <div className="word-wrap">
                <span className="word">{card.word}</span>
                <span className="hl" aria-hidden="true" />
              </div>
              <div className="hint">點一下看定義</div>
            </div>

            {/* 背面 */}
            <div className="card-face card-back">
              <div className="back-label">
                <span className="pos">{card.pos}</span>
              </div>
              {card.zh && <div className="zh-back">{card.zh}</div>}
              <div className="def">{card.def}</div>
              {card.syn.length > 0 && (
                <div className="syn">
                  {card.syn.map((s) => (
                    <span className="chip" key={s}>{s}</span>
                  ))}
                </div>
              )}
              {card.notes && <div className="notes">💡 {card.notes}</div>}
            </div>
          </div>
        </div>

        <button
          aria-label="下一張"
          onClick={() => go(1)}
          disabled={pos === order.length - 1}
          style={{ ...S.arrow, opacity: pos === order.length - 1 ? 0.2 : 0.7 }}
        >
          ›
        </button>
      </main>

      <div style={S.position}>
        {pos + 1} / {order.length}
      </div>

      {/* 評分按鈕：在「按鈕」或「兩者」模式下顯示，正反面皆可按 */}
      {(rateMode === "button" || rateMode === "both") && (
        <div style={S.rateRow}>
          <button
            className={`rate rate-review ${pressed === "review" ? "is-pressed" : ""}`}
            onClick={() => rate("review")}
          >
            待複習
          </button>
          <button
            className={`rate rate-known ${pressed === "known" ? "is-pressed" : ""}`}
            onClick={() => rate("known")}
          >
            已熟
          </button>
        </div>
      )}

      {/* 滑動模式提示 */}
      {rateMode === "swipe" && (
        <div style={S.swipeHint}>← 左滑待複習　·　右滑已熟 →</div>
      )}

      {/* 完成回饋 pop up */}
      {complete && (
        <div style={S.overlay} onClick={() => setComplete(null)}>
          <div style={S.popup} onClick={(e) => e.stopPropagation()}>
            {complete === "all-known" ? (
              <>
                <div style={S.popEmoji}>🎉</div>
                <div style={S.popTitle}>全部熟透了！</div>
                <div style={S.popMsg}>
                  你把全部 {CARDS.length} 張卡都標成「已熟」了，太強了！
                  要不要洗牌再鞏固一次，或從頭再來？
                </div>
                <div style={S.popBtns}>
                  <button className="rate rate-known" onClick={() => { setComplete(null); shuffle(); }}>洗牌再練</button>
                  <button className="rate rate-review" onClick={() => { setComplete(null); resetAll(); }}>從頭開始</button>
                </div>
              </>
            ) : (
              <>
                <div style={S.popEmoji}>✅</div>
                <div style={S.popTitle}>這一輪走完了！</div>
                <div style={S.popMsg}>
                  全部卡片都評分過一輪。已熟 {knownCount} 張、待複習 {reviewCount} 張。
                  要不要只練還沒熟的？
                </div>
                <div style={S.popBtns}>
                  <button className="rate rate-known" onClick={() => { setComplete(null); reviewOnly(); }}>只練未熟 ⭐</button>
                  <button className="rate rate-review" onClick={() => setComplete(null)}>繼續看</button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      <div aria-live="polite" style={S.sr} ref={liveRef} />
    </div>
  );
}

// ── 設計 token ───────────────────────────────────────────────────
const PAPER = "#FBFAF6";
const INK = "#1F3A5F";       // 藍黑墨水
const RED = "#D7263D";        // 紅螢光筆
const RED_SOFT = "rgba(215,38,61,0.22)";
const LINE = "#E4E0D4";
const DISPLAY = "'Georgia', 'Times New Roman', serif";
const BODY = "'Helvetica Neue', system-ui, -apple-system, sans-serif";

const S = {
  shell: {
    minHeight: "100vh",
    background: PAPER,
    backgroundImage: `repeating-linear-gradient(${LINE} 0 1px, transparent 1px 32px)`,
    backgroundPosition: "0 64px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "24px 16px 32px",
    boxSizing: "border-box",
    fontFamily: BODY,
    color: INK,
  },
  header: {
    width: "100%",
    maxWidth: 460,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "baseline",
    gap: 12,
    flexWrap: "wrap",
  },
  eyebrow: {
    fontSize: 12,
    letterSpacing: "0.14em",
    textTransform: "uppercase",
    color: INK,
    opacity: 0.55,
    fontWeight: 600,
  },
  counts: { fontSize: 13, color: INK, opacity: 0.8 },
  progressTrack: {
    width: "100%",
    maxWidth: 460,
    height: 3,
    background: LINE,
    borderRadius: 2,
    marginTop: 12,
    marginBottom: 8,
    overflow: "hidden",
  },
  progressFill: { height: "100%", background: RED, transition: "width 0.4s ease" },
  stage: {
    width: "100%",
    maxWidth: 460,
    display: "flex",
    alignItems: "center",
    gap: 4,
    marginTop: 20,
  },
  arrow: {
    background: "none",
    border: "none",
    fontSize: 38,
    lineHeight: 1,
    color: INK,
    cursor: "pointer",
    padding: "0 4px",
    fontFamily: DISPLAY,
    flexShrink: 0,
  },
  position: { marginTop: 14, fontSize: 13, color: INK, opacity: 0.5, letterSpacing: "0.05em" },
  settingsRow: {
    width: "100%",
    maxWidth: 460,
    marginTop: 10,
    display: "flex",
    gap: 16,
    flexWrap: "wrap",
    justifyContent: "center",
  },
  segWrap: { display: "flex", alignItems: "center", gap: 4 },
  segLabel: { fontSize: 12, color: INK, opacity: 0.5, marginRight: 2 },
  swipeHint: {
    marginTop: 16,
    fontSize: 13,
    color: INK,
    opacity: 0.45,
    letterSpacing: "0.04em",
  },
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(31,58,95,0.32)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    zIndex: 50,
    animation: "fadeIn 0.2s ease",
  },
  popup: {
    background: "#fff",
    borderRadius: 18,
    padding: "30px 26px",
    maxWidth: 360,
    width: "100%",
    textAlign: "center",
    boxShadow: "0 20px 60px -20px rgba(31,58,95,0.5)",
  },
  popEmoji: { fontSize: 46, marginBottom: 8 },
  popTitle: { fontSize: 22, fontWeight: 700, color: INK, fontFamily: DISPLAY, marginBottom: 10 },
  popMsg: { fontSize: 15, lineHeight: 1.6, color: INK, opacity: 0.75, marginBottom: 22 },
  popBtns: { display: "flex", gap: 10, justifyContent: "center" },
  rateRow: {
    marginTop: 18,
    display: "flex",
    gap: 10,
    width: "100%",
    maxWidth: 460,
    justifyContent: "center",
  },
  tools: {
    width: "100%",
    maxWidth: 460,
    marginTop: 14,
    display: "flex",
    gap: 8,
    flexWrap: "wrap",
    justifyContent: "center",
  },
  badge: {
    position: "absolute",
    top: 14,
    right: 14,
    fontSize: 11,
    padding: "3px 9px",
    borderRadius: 20,
    letterSpacing: "0.05em",
    fontWeight: 600,
  },
  badgeKnown: { background: RED, color: "#fff" },
  badgeReview: { background: "transparent", color: INK, border: `1px solid ${LINE}`, opacity: 0.7 },
  sr: {
    position: "absolute",
    width: 1,
    height: 1,
    overflow: "hidden",
    clip: "rect(0 0 0 0)",
  },
};

const CSS = `
* { -webkit-tap-highlight-color: transparent; }

.card {
  flex: 1;
  height: 300px;
  perspective: 1400px;
  cursor: pointer;
  outline: none;
  animation: cardIn 0.3s ease;
}
@keyframes cardIn {
  from { opacity: 0; }
  to   { opacity: 1; }
}
.card:focus-visible .card-inner { box-shadow: 0 0 0 3px ${RED}; border-radius: 14px; }

.card-inner {
  position: relative;
  width: 100%;
  height: 100%;
  transition: transform 0.5s cubic-bezier(0.4, 0.0, 0.2, 1);
  transform-style: preserve-3d;
}
.card-inner.is-flipped { transform: rotateY(180deg); }

.card-face {
  position: absolute;
  inset: 0;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
  border-radius: 14px;
  background: #fff;
  border: 1px solid ${LINE};
  box-shadow: 0 10px 30px -16px rgba(31,58,95,0.4), 0 2px 6px -4px rgba(31,58,95,0.2);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 28px 26px;
  box-sizing: border-box;
  text-align: center;
  overflow: hidden;
}
.card-front { transform: rotateY(0deg) translateZ(1px); background: #fff; }
.card-back { transform: rotateY(180deg) translateZ(1px); justify-content: flex-start; background: #fff; }

.word-wrap { position: relative; display: inline-block; padding: 2px 6px; }
.star {
  position: absolute;
  top: 14px;
  left: 14px;
  font-size: 18px;
  color: ${RED};
  line-height: 1;
}
.word {
  font-family: ${DISPLAY};
  font-size: clamp(30px, 8vw, 42px);
  font-weight: 600;
  color: ${INK};
  letter-spacing: -0.01em;
  position: relative;
  z-index: 2;
}
/* 紅螢光筆刷 — 卡片的招牌元素 */
.hl {
  position: absolute;
  left: 0; right: 0;
  bottom: 6px;
  height: 0.55em;
  background: ${RED_SOFT};
  transform: skewX(-12deg) scaleX(0);
  transform-origin: left center;
  z-index: 1;
  animation: swipe 0.55s 0.15s cubic-bezier(0.5, 0, 0.2, 1) forwards;
}
@keyframes swipe { to { transform: skewX(-12deg) scaleX(1); } }

.zh-back {
  margin-top: 12px;
  font-size: 18px;
  font-weight: 600;
  color: ${RED};
  width: 100%;
  text-align: left;
  font-family: ${BODY};
}
.hint {
  position: absolute;
  bottom: 16px;
  font-size: 11px;
  letter-spacing: 0.08em;
  color: ${INK};
  opacity: 0.32;
}

.back-label {
  width: 100%;
  display: flex;
  justify-content: flex-start;
  padding-bottom: 10px;
  border-bottom: 1px solid ${LINE};
}
.pos { font-size: 13px; color: ${INK}; opacity: 0.5; font-style: italic; font-family: ${DISPLAY}; }
.def {
  margin-top: 10px;
  font-size: 17px;
  line-height: 1.6;
  color: ${INK};
  text-align: left;
  width: 100%;
  overflow-y: auto;
}
.syn {
  margin-top: 14px;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  width: 100%;
}
.chip {
  font-size: 12.5px;
  padding: 3px 10px;
  border-radius: 20px;
  background: ${PAPER};
  border: 1px solid ${LINE};
  color: ${INK};
  opacity: 0.85;
}
.notes {
  margin-top: 14px;
  width: 100%;
  text-align: left;
  font-size: 14px;
  line-height: 1.5;
  color: ${INK};
  opacity: 0.7;
  font-family: ${BODY};
  background: ${PAPER};
  border-radius: 8px;
  padding: 8px 10px;
  box-sizing: border-box;
}

.rate {
  flex: 1;
  max-width: 180px;
  padding: 13px 16px;
  border-radius: 11px;
  font-size: 15px;
  font-weight: 600;
  font-family: ${BODY};
  cursor: pointer;
  border: 1px solid transparent;
  transition: transform 0.12s ease, background 0.2s ease;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}
.rate:active { transform: scale(0.97); }
.rate-flip { background: ${INK}; color: #fff; }
.rate-known { background: ${RED}; color: #fff; }
.rate-review { background: #fff; color: ${INK}; border-color: ${LINE}; }

/* 按下評分鍵的明確回饋：縮放 + 高亮環 + 變色 */
.rate.is-pressed {
  transform: scale(0.94);
  box-shadow: 0 0 0 4px rgba(215,38,61,0.28);
}
.rate-known.is-pressed {
  background: #b01e30;
}
.rate-review.is-pressed {
  background: ${RED};
  color: #fff;
  border-color: ${RED};
}
.rate-review.is-pressed kbd {
  background: rgba(255,255,255,0.25);
  border-color: rgba(255,255,255,0.4);
  color: #fff;
  opacity: 1;
}
kbd {
  font-family: ${BODY};
  font-size: 11px;
  background: rgba(255,255,255,0.25);
  border: 1px solid rgba(255,255,255,0.4);
  border-radius: 4px;
  padding: 1px 5px;
}
.rate-review kbd { background: ${PAPER}; border-color: ${LINE}; color: ${INK}; opacity: 0.6; }

.tool {
  background: ${PAPER};
  border: 1px solid ${LINE};
  color: ${INK};
  opacity: 0.85;
  padding: 7px 14px;
  border-radius: 8px;
  font-size: 13px;
  font-family: ${BODY};
  cursor: pointer;
  transition: opacity 0.2s ease, border-color 0.2s ease;
}
.tool:hover:not(:disabled) { opacity: 1; border-color: ${INK}; }
.tool:disabled { opacity: 0.3; cursor: default; }
.tool-reset { color: ${RED}; border-color: ${RED_SOFT}; opacity: 0.7; }

.seg {
  background: ${PAPER};
  border: 1px solid ${LINE};
  color: ${INK};
  opacity: 0.7;
  padding: 4px 10px;
  border-radius: 7px;
  font-size: 12.5px;
  font-family: ${BODY};
  cursor: pointer;
  transition: all 0.18s ease;
}
.seg-on {
  background: ${INK};
  color: #fff;
  border-color: ${INK};
  opacity: 1;
}
.swipe-badge {
  position: absolute;
  top: 18px;
  z-index: 5;
  font-size: 15px;
  font-weight: 700;
  padding: 6px 14px;
  border-radius: 20px;
  font-family: ${BODY};
  pointer-events: none;
}
.swipe-left { right: 18px; background: #fff; color: ${INK}; border: 2px solid ${INK}; transform: rotate(8deg); }
.swipe-right { left: 18px; background: ${RED}; color: #fff; transform: rotate(-8deg); }
@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }

@media (prefers-reduced-motion: reduce) {
  .card-inner { transition: none; }
  .card { animation: none; }
  .hl { animation: none; transform: skewX(-12deg) scaleX(1); }
  .rate:active { transform: none; }
  .rate.is-pressed { transform: none; } /* 保留變色與高亮環，僅移除縮放 */
}
`;
