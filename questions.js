// 原创成人急救情境题，每题一个最佳答案；场景、资源和人员资质均是作答条件。
// 修改选项时同步核对正确答案与解析；sources 保留原始依据。
window.QUIZ_QUESTIONS = [
  {
    "id": "scene-safety",
    "category": "现场安全",
    "title": "弯道上的最初分工",
    "scenario": "你和一名同伴在湿滑下坡的盲弯外，看见跑者倒在赛道边。他能回答问题，后方跑者仍快速进入弯道，尚无人提醒减速。接近伤者前，怎样分工更合适？",
    "correctAnswer": "C",
    "explanation": "这里首先要控制的是仍在发生的碰撞和滑坠风险。先评估接近路线，并让同伴在安全位置提醒来人，再接近检查。A、D中的取包和呼救可能需要进行，但不能代替现场安全判断；B在伤情尚不明时先扶起伤者，还可能增加损伤。若现场无法安全接近，应请求专业支援。",
    "takeaway": "接近前先评估风险；分工呼救也不能替代现场安全。",
    "sources": [
      {
        "label": "美国红十字会：First Aid Steps",
        "url": "https://www.redcross.org/take-a-class/first-aid/performing-first-aid/first-aid-steps"
      }
    ],
    "options": [
      {
        "id": "A",
        "text": "请同伴先去取急救包，自己沿赛道走到伤者身边评估。"
      },
      {
        "id": "B",
        "text": "先把伤者扶到弯道外，再请同伴提醒后续跑者减速。"
      },
      {
        "id": "C",
        "text": "先确认接近路线安全，请同伴在安全位置提醒来人减速。"
      },
      {
        "id": "D",
        "text": "请同伴先呼叫赛事医疗，自己直接进入弯道检查伤者。"
      }
    ]
  },
  {
    "id": "emergency-call",
    "category": "呼救协同",
    "title": "120还需要哪条信息？",
    "scenario": "你已向120说明患者人数、主要症状和回拨电话，但只把地点报成“坪山40赛道CP3附近”。调度员表示不熟悉赛事站点。此时补充哪组信息最有助于定位和接应？",
    "correctAnswer": "A",
    "explanation": "本题人数、症状和电话已经说明，缺口是实际位置。应把赛事内部站点名转成调度员能核对的地点信息，并按询问补充道路入口等接应条件。赛事起点或村庄中心不能代替患者实际位置，也不应只转交他人就等待。提供坐标后仍要保持联络，确认接应安排。",
    "takeaway": "内部站点名不等于可定位地址；补充实际位置和接应线索。",
    "sources": [
      {
        "label": "深圳市卫健委：120呼叫中的地址与接应要求",
        "url": "https://wjw.sz.gov.cn/xxgk/gzdt/content/post_13080039.html"
      }
    ],
    "options": [
      {
        "id": "A",
        "text": "补充当前位置的坐标、附近地标和可供救援接应的道路入口。"
      },
      {
        "id": "B",
        "text": "用赛事起点地址作为接车地点，再按CP3的赛道里程寻找患者。"
      },
      {
        "id": "C",
        "text": "提供最近村庄的中心位置，请救援到村后再问路前往事故现场。"
      },
      {
        "id": "D",
        "text": "先让调度员联系赛事负责人，等组委会统一提供全部站点位置。"
      }
    ]
  },
  {
    "id": "cardiac-arrest",
    "category": "心肺复苏",
    "title": "设备到达前的处置",
    "scenario": "现场安全。一名成年人无反应，仅偶尔不规则喘息。你是受过CPR培训的非医务急救跑者；同伴已拨打120，另一人取AED，预计约两分钟到达。你现在应怎样做？",
    "correctAnswer": "D",
    "explanation": "对非医务救护者，无反应且无正常呼吸（包括只有濒死样喘息）就应按疑似心搏骤停处理。呼救、取AED已经分工，不应再等待设备或血氧读数才开始CPR。A把异常喘息误当成可以侧卧观察的正常呼吸；B、C会推迟按压。",
    "takeaway": "不要让测量或等待设备，延误已经有指征的CPR。",
    "sources": [
      {
        "label": "AHA 2025：成人心搏骤停识别与复苏启动",
        "url": "https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-basic-life-support"
      }
    ],
    "options": [
      {
        "id": "A",
        "text": "先让患者侧卧保持气道通畅，持续观察呼吸至AED到场。"
      },
      {
        "id": "B",
        "text": "先用随身血氧仪确认是否缺氧，再决定要不要开始按压。"
      },
      {
        "id": "C",
        "text": "先等待AED判断心律性质，再根据分析结果启动心肺复苏。"
      },
      {
        "id": "D",
        "text": "立即开始心肺复苏，AED送到后尽快按设备提示使用。"
      }
    ]
  },
  {
    "id": "compressions",
    "category": "心肺复苏",
    "title": "一次按压质量调整",
    "scenario": "两名受训者正在为成年人实施CPR。按压已持续近两分钟，当前频率约110次/分，但施救者明显疲劳，按压变浅、回弹也不充分，同伴可以接替。哪项调整最合适？",
    "correctAnswer": "B",
    "explanation": "110次/分已在成人推荐频率范围内，问题是疲劳导致深度和回弹下降。应尽快换由同伴按压，并尽量缩短交接停顿。通常约每两分钟轮换，质量下降时应及时调整。A、C用不合适的频率弥补质量问题；D造成不必要的长时间中断。",
    "takeaway": "频率合适不代表质量合格，还要看深度、回弹和中断。",
    "sources": [
      {
        "label": "AHA 2025：高质量CPR与按压者轮换",
        "url": "https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-basic-life-support"
      },
      {
        "label": "美国心脏协会：成人按压质量",
        "url": "https://cpr.heart.org/en/resources/what-is-cpr"
      }
    ],
    "options": [
      {
        "id": "A",
        "text": "把按压频率提高到每分钟130次，以增加次数补偿深度不足。"
      },
      {
        "id": "B",
        "text": "由同伴尽快接替按压，缩短换人停顿，恢复合适深度和充分回弹。"
      },
      {
        "id": "C",
        "text": "把按压频率降到每分钟80次，以较慢节奏维持足够按压深度。"
      },
      {
        "id": "D",
        "text": "暂停按压半分钟，让原施救者恢复体力后继续原来的操作。"
      }
    ]
  },
  {
    "id": "aed-safety",
    "category": "AED使用",
    "title": "AED提示后的下一步",
    "scenario": "一名成年人仍无反应、无正常呼吸。AED首次分析后提示“不建议电击”，电极片贴附正常。你已受过CPR和AED培训，接下来应选择哪项操作？",
    "correctAnswer": "B",
    "explanation": "“不建议电击”只表示这次分析不需要除颤，并不代表循环已经恢复。患者仍无反应、无正常呼吸，应立即恢复CPR，从胸外按压开始，继续遵循AED提示。A、C延长了按压中断；D在没有恢复正常呼吸时改为观察，会遗漏仍需复苏的情况。",
    "takeaway": "不建议电击，不等于不需要CPR。",
    "sources": [
      {
        "label": "美国红十字会：电击后或无需电击时恢复CPR",
        "url": "https://www.redcross.org/take-a-class/aed/using-an-aed/aed-steps"
      }
    ],
    "options": [
      {
        "id": "A",
        "text": "关机后重新启动AED，再分析一次以核实刚才的判断。"
      },
      {
        "id": "B",
        "text": "立即恢复心肺复苏，保留电极片并继续按照设备提示操作。"
      },
      {
        "id": "C",
        "text": "暂时停止胸外按压，保留电极片等待下一次自动心律分析。"
      },
      {
        "id": "D",
        "text": "改为侧卧位保持气道通畅，在等待救援时继续观察反应与呼吸变化。"
      }
    ]
  },
  {
    "id": "major-bleeding",
    "category": "外伤止血",
    "title": "敷料被血浸透以后",
    "scenario": "你戴着手套，用敷料直接加压一处没有异物的腿部伤口。血液浸透了贴着伤口的敷料，出血仍在继续；同伴已呼救并正去取止血带。在器材送到前，怎样处理这层敷料？",
    "correctAnswer": "D",
    "explanation": "持续直接加压时，不应因为原始敷料浸透就把它拿掉或反复掀开。继续对准出血处牢固加压；必要时可在其上增加一块敷料，但不应不断堆叠，也不能以抬高伤肢代替加压。器材到达后，受训人员应及时针对危及生命的肢体出血使用适当止血措施。",
    "takeaway": "原始敷料留在伤口上，持续加压并衔接进一步止血。",
    "sources": [
      {
        "label": "美国红十字会：持续加压时敷料浸透的处理",
        "url": "https://www.redcross.org/take-a-class/resources/learn-first-aid/bleeding-life-threatening-external"
      }
    ],
    "options": [
      {
        "id": "A",
        "text": "移除已浸透的敷料，换上干净敷料后重新对伤口加压。"
      },
      {
        "id": "B",
        "text": "在原处继续叠加多层敷料，包扎固定后改为抬高伤肢。"
      },
      {
        "id": "C",
        "text": "短暂松开加压的双手并掀起敷料，检查出血位置后再重新按压。"
      },
      {
        "id": "D",
        "text": "保留贴着伤口的原始敷料，持续对准出血处用手牢固加压。"
      }
    ]
  },
  {
    "id": "heat-emergency",
    "category": "冷热急症",
    "title": "高温路段的处置顺序",
    "scenario": "一名跑者在闷热路段运动后，身体很热、步态不稳，不能准确回答自己在哪里，皮肤仍有汗。现场尚无可靠体温读数，也未通知医疗。以下哪种处置顺序最合适？",
    "correctAnswer": "A",
    "explanation": "热环境中运动后出现明显意识异常，需要警惕热射病等危急情况，不能因仍出汗或没有体温读数就延后救援。呼救同时尽快主动降温，并监测状态。B等待观察且让意识异常者饮水，C等待某个读数，D等待医护到场才降温，都可能延误处理。",
    "takeaway": "意识异常时先启动救援与降温，不等待出汗停止或测温确认。",
    "sources": [
      {
        "label": "美国红十字会：热射病识别与立即降温",
        "url": "https://www.redcross.org/take-a-class/resources/learn-first-aid/heat-stroke"
      },
      {
        "label": "美国红十字会：热射病时不要给予饮品",
        "url": "https://www.redcross.org/get-help/how-to-prepare-for-emergencies/types-of-emergencies/extreme-heat-safety.html"
      }
    ],
    "options": [
      {
        "id": "A",
        "text": "立即呼叫医疗救援，同时在安全处采取可行的主动降温。"
      },
      {
        "id": "B",
        "text": "先在阴凉处休息补水，十分钟后再根据意识情况呼救。"
      },
      {
        "id": "C",
        "text": "先用额温枪确认是否超过40℃，达到阈值后再启动救援。"
      },
      {
        "id": "D",
        "text": "先呼叫医疗救援并静卧观察，待医护到场确认病因后再降温。"
      }
    ]
  },
  {
    "id": "hypothermia",
    "category": "冷热急症",
    "title": "避风保暖后的补水判断",
    "scenario": "一名跑者淋雨后发抖、反应迟钝。你已呼叫医疗，将他安置在避风处并换除湿衣、保温。等待期间，同伴准备了温水。出现哪种状态，才具备考虑少量温热饮品的关键条件？",
    "correctAnswer": "C",
    "explanation": "能否口服，关键是意识清醒且能安全吞咽；符合条件时才可考虑少量温热、无咖啡因饮品，并持续观察。A的皮肤变化不能证明吞咽安全；B的停抖不一定是好转；D的短暂睁眼、点头也不等于清醒。仍有意识异常时不要喂饮品，也不要以补水代替保温和医疗评估。",
    "takeaway": "清醒且能安全吞咽，才考虑少量温热饮品。",
    "sources": [
      {
        "label": "美国红十字会：失温时给予温热饮品的条件",
        "url": "https://www.redcross.org/take-a-class/resources/learn-first-aid/hypothermia"
      }
    ],
    "options": [
      {
        "id": "A",
        "text": "手脚已经开始回暖，皮肤颜色改善，但仍觉得全身发冷。"
      },
      {
        "id": "B",
        "text": "发抖已经明显减少，能被扶坐起来，但回答仍有些含糊。"
      },
      {
        "id": "C",
        "text": "已经恢复清醒，能持续正常交流，并能安全吞咽温热的饮品。"
      },
      {
        "id": "D",
        "text": "可以睁眼和点头示意口渴，但仍需反复提醒才能作出回应。"
      }
    ]
  },
  {
    "id": "spinal-injury",
    "category": "外伤处理",
    "title": "等待救援时出现变化",
    "scenario": "成年人跌落后侧卧在安全、坚实的地面，曾诉颈痛和手麻。你已请求医疗救援，原先让他保持不动；现在他失去反应、无正常呼吸。同伴正在取AED。作为受训急救跑者，应如何调整处置？",
    "correctAnswer": "B",
    "explanation": "疑似脊柱损伤应避免不必要移动，但需要实施CPR是例外。题中已出现无反应、无正常呼吸，应在安全原地做便于CPR的必要体位调整，尽量减少脊柱扭动并立即复苏。A、D先等固定，C先搬运到站，都会延误当前的生命威胁处置。",
    "takeaway": "限制不必要移动，但不能因此推迟有指征的CPR。",
    "sources": [
      {
        "label": "美国红十字会：疑似脊柱损伤的移动例外",
        "url": "https://www.redcross.org/take-a-class/resources/learn-first-aid/head-neck-spinal-injury"
      },
      {
        "label": "AHA 2025：复苏地点与体位",
        "url": "https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-basic-life-support"
      }
    ],
    "options": [
      {
        "id": "A",
        "text": "维持原有侧卧体位，等救援人员到场并固定颈部以后再进行复苏。"
      },
      {
        "id": "B",
        "text": "为实施CPR调整必要体位，减少脊柱扭动并立即开始复苏。"
      },
      {
        "id": "C",
        "text": "先转移到附近的医疗站点，再利用站内硬质地面开展复苏。"
      },
      {
        "id": "D",
        "text": "先完成颈部和四肢的固定，再小心转为仰卧位并开始胸外按压。"
      }
    ]
  },
  {
    "id": "medical-withdrawal",
    "category": "赛事协同",
    "title": "休息好转后的参赛请求",
    "scenario": "本赛事医疗人员已合理判定选手不宜继续，现场裁判安排其退赛，但登记尚未完成。选手休息后自述好转，希望由你陪同继续。此时急救跑者应如何衔接后续流程？",
    "correctAnswer": "A",
    "explanation": "规程要求，被医疗人员合理判定不应继续参赛的选手，按现场裁判和工作人员指引进行退赛登记。自述好转、某个单项指标恢复或有人陪同，都不能由急救跑者据此自行放行。应反馈新情况，并按现有安排完成登记交接，不能先复跑再补报。",
    "takeaway": "反馈变化，按医疗与裁判安排交接，不自行撤销退赛。",
    "sources": [
      {
        "label": "本赛事竞赛规程V5：第17页、第20页",
        "url": "assets/competition-rules-v5.pdf#page=17"
      }
    ],
    "options": [
      {
        "id": "A",
        "text": "向医疗与裁判反馈变化，按现有退赛安排完成登记与交接。"
      },
      {
        "id": "B",
        "text": "陪同选手先走到下一站复查，再根据复查结果补办登记。"
      },
      {
        "id": "C",
        "text": "复测静息心率恢复正常后，由急救跑者自行报告并安排其离站。"
      },
      {
        "id": "D",
        "text": "取得同组跑友的陪同承诺后，先安排其离站，再向裁判补报新情况。"
      }
    ]
  }
];

