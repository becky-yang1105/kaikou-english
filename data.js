window.KAIKOU = {
  phases: [
    {n:1, range:'0–1 月', title:'能活下来', goal:'发音关 + 150 个高频语块', tasks:'点餐、问路、自我介绍、发一条简单工作消息', need:0},
    {n:2, range:'1–3 月', title:'能办事', goal:'30 个工作与旅行场景演习', tasks:'独立值机入住、5 分钟简单会议、写 5 句工作邮件', need:8},
    {n:3, range:'3–6 月', title:'能聊起来', goal:'从背语块到自由组合', tasks:'15 分钟无脚本对话、听懂常速要点、写周报与邮件', need:18},
    {n:4, range:'6–12 月', title:'能流利', goal:'反应自动化，不再逐字翻译', tasks:'开会表达与协商、旅行深度聊天、写清晰工作文档', need:28}
  ],
  rescue: [
    'Could you say that again, please?',
    'Can you speak slower, please?',
    'One moment, please.',
    'Let me think for a second.',
    'I am sorry, I did not catch that.',
    'Could you write it down for me?'
  ],
  chunks: [
    ['Hi, nice to meet you.','你好，很高兴认识你。','问候'],
    ['How are you doing?','你好吗？','问候'],
    ["I'm good, thank you.",'我很好，谢谢。','问候'],
    ['Good morning, everyone.','大家早上好。','问候'],
    ['Long time no see.','好久不见。','问候'],
    ['What is your name, please?','请问你叫什么名字？','问候'],
    ["I'm Lin from the design team.",'我是设计部的林。','问候'],
    ["It's a pleasure to meet you.",'很高兴认识您。','问候'],
    ['Have a nice day.','祝你今天愉快。','问候'],
    ['See you tomorrow.','明天见。','问候'],

    ['I work in product design.','我做产品设计。','自我介绍'],
    ["I've been here for two years.",'我在这里两年了。','自我介绍'],
    ["I'm responsible for the launch plan.",'我负责上线方案。','自我介绍'],
    ['Let me introduce myself.','我自我介绍一下。','自我介绍'],
    ["I'm still learning English, so please be patient.",'我还在学英语，请多包涵。','自我介绍'],
    ['Could you speak a little slower?','能说慢一点吗？','自我介绍'],
    ['I travel for work quite often.','我经常因公出差。','自我介绍'],
    ["This is my first time here.",'我第一次来这里。','自我介绍'],
    ["I'm from Shanghai, China.",'我来自中国上海。','自我介绍'],
    ['Nice working with you.','很高兴和你合作。','自我介绍'],

    ['Could you say that again, please?','能再说一遍吗？','救急'],
    ['Can you speak slower, please?','能说慢一点吗？','救急'],
    ['What does this word mean?','这个词是什么意思？','救急'],
    ['How do you say this in English?','这个用英语怎么说？','救急'],
    ['Let me think for a second.','让我想一下。','救急'],
    ['One moment, please.','请稍等一下。','救急'],
    ["I'm sorry, I didn't catch that.",'抱歉，我没听清。','救急'],
    ['Could you write it down for me?','能帮我写下来吗？','救急'],
    ['Do you speak Chinese?','你会说中文吗？','救急'],
    ['Thank you for your patience.','谢谢你的耐心。','救急'],

    ['Could I have a latte, please?','请给我一杯拿铁。','点餐'],
    ["I'd like a table for two.",'我想要两人桌。','点餐'],
    ['What do you recommend?','有什么推荐？','点餐'],
    ['Is this spicy?','这个辣吗？','点餐'],
    ['No sugar, please.','请不要加糖。','点餐'],
    ["I'd like it iced, please.",'我要冰的，谢谢。','点餐'],
    ['Can I have the menu, please?','可以给我菜单吗？','点餐'],
    ['Could we have the bill, please?','可以结账吗？','点餐'],
    ["It's delicious.",'很好吃。','点餐'],
    ['I am allergic to nuts.','我对坚果过敏。','点餐'],

    ['Excuse me, where is the nearest station?','打扰一下，最近的车站在哪？','问路'],
    ['How do I get to the museum?','去博物馆怎么走？','问路'],
    ['Turn left at the corner.','在拐角左转。','问路'],
    ['Is it far from here?','离这里远吗？','问路'],
    ['Can I take a taxi from here?','能从这里打车吗？','问路'],
    ['Please take me to this address.','请带我去这个地址。','问路'],
    ['How long does it take?','要多久？','问路'],
    ['Could you show me on the map?','能在地图上指给我看吗？','问路'],
    ["I think I'm lost.",'我好像迷路了。','问路'],
    ['Thank you for your help.','谢谢你的帮助。','问路'],

    ['Hi, I have a reservation under Lin.','你好，我有以 Lin 名义订的房。','酒店'],
    ['Could you check in for me, please?','能帮我办入住吗？','酒店'],
    ['Here is my passport.','这是我的护照。','酒店'],
    ['Is breakfast included?','含早餐吗？','酒店'],
    ['What time is check-out?','几点退房？','酒店'],
    ['Could I have a wake-up call at seven?','能早上七点叫醒我吗？','酒店'],
    ["The Wi-Fi isn't working.",'无线网连不上。','酒店'],
    ['Could I get an extra towel?','能多给一条毛巾吗？','酒店'],
    ['Is there a gym in the hotel?','酒店有健身房吗？','酒店'],
    ['Thank you, that is all for now.','谢谢，暂时没别的了。','酒店'],

    ['Where is the check-in counter?','值机柜台在哪？','机场'],
    ['I have one suitcase to check in.','我有一件行李要托运。','机场'],
    ['Is my flight on time?','我的航班准点吗？','机场'],
    ['Which gate should I go to?','我该去哪个登机口？','机场'],
    ['What time does boarding start?','几点开始登机？','机场'],
    ["I'm here for a connecting flight.",'我是转机。','机场'],
    ['Could I have a window seat?','能给我靠窗座位吗？','机场'],
    ['My luggage is missing.','我的行李不见了。','机场'],
    ['Where is the baggage claim?','行李提取处在哪？','机场'],
    ['I need to declare something.','我有东西需要申报。','机场'],

    ['How much is this?','这个多少钱？','购物'],
    ['Can I try this on?','我可以试穿吗？','购物'],
    ['Do you have a bigger size?','有大一号的吗？','购物'],
    ['Is there a discount?','有折扣吗？','购物'],
    ['Can I pay by card?','可以刷卡吗？','购物'],
    ['Could I get a receipt, please?','能给我小票吗？','购物'],
    ["I'm just looking, thank you.",'我只是看看，谢谢。','购物'],
    ['Do you have this in another color?','这个有别的颜色吗？','购物'],
    ['Can I return this?','这个可以退吗？','购物'],
    ["That's a bit too expensive.",'有点太贵了。','购物'],

    ['It is from seven to ten.','是七点到十点。','数字时间'],
    ["Let's meet at three thirty.",'我们三点半见吧。','数字时间'],
    ['I will be ten minutes late.','我会迟到十分钟。','数字时间'],
    ['The meeting is on Thursday afternoon.','会议在周四下午。','数字时间'],
    ['Please send it by Friday.','请周五前发给我。','数字时间'],
    ['Room twelve oh eight, please.','请去 1208 房。','数字时间'],
    ['Gate B twelve, boarding at nine twenty.','B12 登机口，九点二十登机。','数字时间'],
    ['It takes about twenty minutes.','大约要二十分钟。','数字时间'],
    ['I have fifteen minutes right now.','我现在有十五分钟。','数字时间'],
    ['We need one more day.','我们还需要一天。','数字时间'],

    ['Hi Tom, quick update on the project.','嗨 Tom，项目快速同步一下。','工作消息'],
    ["I've finished the first draft.",'初稿我写完了。','工作消息'],
    ['Could you take a look when you have a minute?','方便时帮我看一下好吗？','工作消息'],
    ['Let me get back to you by Friday.','我周五前回复你。','工作消息'],
    ["I'll send the file over right away.",'我马上把文件发过去。','工作消息'],
    ['Just checking in on this.','跟进一下这件事。','工作消息'],
    ['Thanks for the quick reply.','谢谢快速回复。','工作消息'],
    ['No rush at all.','不急，慢慢来。','工作消息'],
    ['Could you confirm the time?','能确认一下时间吗？','工作消息'],
    ["I'll keep you posted.",'有进展我会同步你。','工作消息'],

    ['Shall we get started?','我们可以开始了吗？','会议'],
    ['Could you give me a quick update?','能简单同步一下进度吗？','会议'],
    ["Here's where we are right now.",'目前进展是这样。','会议'],
    ['Is anything blocking you?','有卡住的地方吗？','会议'],
    ['That works for me.','我这边可以。','会议'],
    ['Could we move it to Thursday?','能改到周四吗？','会议'],
    ['Sorry, could you repeat the last part?','抱歉，最后一部分能重复吗？','会议'],
    ['I have one quick question.','我有一个小问题。','会议'],
    ["Let's put it on the agenda.",'我们把它加进议程吧。','会议'],
    ["Thanks everyone, that's a wrap.",'谢谢大家，今天就到这里。','会议'],

    ['I have attached the plan for your review.','附件是方案，请您审阅。','邮件'],
    ['Please let me know if you have any questions.','有问题请随时告诉我。','邮件'],
    ['I look forward to hearing from you.','期待您的回复。','邮件'],
    ['Apologies for the short delay.','抱歉稍有延误。','邮件'],
    ['Just following up on my last email.','跟进一下我上一封邮件。','邮件'],
    ['Could we schedule a short call?','能约个简短电话吗？','邮件'],
    ['I will send it across by Friday afternoon.','我周五下午前发给您。','邮件'],
    ['Many thanks for your support.','非常感谢您的支持。','邮件'],
    ['Happy to help anytime.','随时乐意帮忙。','邮件'],
    ['Please feel free to reach out.','欢迎随时联系。','邮件'],

    ["I think that's a good idea.",'我觉得这个主意不错。','协商'],
    ['I am not sure about that.','这个我不太确定。','协商'],
    ['Could we try another option?','我们能试试别的方案吗？','协商'],
    ['From my point of view, it is worth a try.','在我看来，值得试一试。','协商'],
    ['That makes sense.','有道理。','协商'],
    ["Let's agree on the next step.",'我们把下一步定下来吧。','协商'],
    ["I'd prefer to keep it simple.",'我更倾向于简单一点。','协商'],
    ['Can we revisit this next week?','下周再讨论这个好吗？','协商'],
    ['I see your point, but we have limited time.','我理解你的意思，不过时间有限。','协商'],
    ['Sounds good to me.','我没问题。','协商'],

    ['How was your weekend?','周末过得怎么样？','闲聊'],
    ['I went for a walk by the river.','我去河边散步了。','闲聊'],
    ['That sounds lovely.','听起来真不错。','闲聊'],
    ['Have you tried the coffee here?','你试过这里的咖啡吗？','闲聊'],
    ['The weather is nice today.','今天天气很好。','闲聊'],
    ["It's my first trip to this city.",'我第一次来这个城市。','闲聊'],
    ['What do you do for fun?','你平时有什么爱好？','闲聊'],
    ['Could I take a photo with you?','能和你合个影吗？','闲聊'],
    ["Let's keep in touch.",'保持联系哦。','闲聊'],
    ['Hope to see you again soon.','希望很快再见到你。','闲聊'],

    ['My flight has been delayed.','我的航班延误了。','突发'],
    ['Could you help me rebook?','能帮我改签吗？','突发'],
    ['I have lost my passport.','我护照丢了。','突发'],
    ['Where is the nearest pharmacy?','最近的药店在哪？','突发'],
    ["I don't feel very well.",'我有点不舒服。','突发'],
    ['I need to cancel my reservation.','我需要取消预订。','突发'],
    ['Could you call a taxi for me?','能帮我叫辆出租车吗？','突发'],
    ['Something is wrong with the payment.','付款出了点问题。','突发'],
    ['Excuse me, I need some help.','打扰一下，我需要帮忙。','突发'],
    ['Is there an English-speaking staff member?','有会讲英语的工作人员吗？','突发']
  ],
  abilities: [
    {t:'开口说第一句英文',d:'不怕出错，跟读 10 句',cat:'基础',phase:1,on:true},
    {t:'点一杯咖啡',d:'听懂问什么，说出要什么',cat:'旅行',phase:1,on:true},
    {t:'问路与打车',d:'听懂方向，说清目的地',cat:'旅行',phase:1,on:false},
    {t:'餐厅点餐买单',d:'看菜单、提要求、分账',cat:'旅行',phase:1,on:true},
    {t:'办酒店入住',d:'报预订、交护照、拿房卡',cat:'旅行',phase:1,on:false},
    {t:'机场值机托运',d:'听懂座位与登机口',cat:'旅行',phase:1,on:false},
    {t:'购物与退税',d:'问价、试穿、刷卡、小票',cat:'旅行',phase:1,on:false},
    {t:'发一条英文消息',d:'同步进度、约时间',cat:'工作',phase:1,on:true},
    {t:'听懂会议要点',d:'抓关键词，会礼貌确认',cat:'工作',phase:1,on:false},
    {t:'用救命句活下来',d:'听不懂也能让对方慢下来',cat:'基础',phase:1,on:true},
    {t:'写清楚一封邮件',d:'三档表达挑一档发出',cat:'工作',phase:2,on:false},
    {t:'主持 5 分钟短会',d:'开场、同步、收尾',cat:'工作',phase:2,on:false},
    {t:'说明进度与卡点',d:'不慌不忙把事说清',cat:'工作',phase:2,on:false},
    {t:'处理突发改签',d:'延误、行李丢失时沟通',cat:'旅行',phase:2,on:false},
    {t:'独立办退房与账单核对',d:'核对费用、发票与寄存',cat:'旅行',phase:2,on:false},
    {t:'请求同事帮忙',d:'礼貌提出协作请求',cat:'工作',phase:2,on:false},
    {t:'约跨时区会议',d:'确认时区和双方时间',cat:'工作',phase:2,on:false},
    {t:'15 分钟无脚本对话',d:'不靠背句子也能接住',cat:'综合能力',phase:3,on:false},
    {t:'表达观点与协商',d:'同意、反对、提替代方案',cat:'工作',phase:3,on:false},
    {t:'听懂常速要点',d:'抓主旨不纠结每个词',cat:'综合能力',phase:3,on:false},
    {t:'写周报与项目说明',d:'条理清楚地书面表达',cat:'工作',phase:3,on:false},
    {t:'旅行深度聊天',d:'聊兴趣、城市与生活',cat:'旅行',phase:3,on:false},
    {t:'主持会议并处理争议',d:'控场、追问、达成共识',cat:'工作',phase:4,on:false},
    {t:'写清晰工作文档',d:'方案、复盘与正式邮件',cat:'工作',phase:4,on:false}
  ],
  scenarios: [
    {id:'s01',cat:'旅行',place:'酒店入住',who:'前台 Luna',icon:'♡',unlock:'办酒店入住',
      turns:[
        ['Good evening! Welcome to Sakura Hotel. Do you have a reservation?','晚上好！欢迎来到樱花酒店，您有预订吗？','Yes, I have a reservation under Lin.','是的，我有以 Lin 名义订的房间。'],
        ['Wonderful! May I see your passport, please?','太好了！可以给我看一下护照吗？','Here is my passport. Could you check in for me, please?','这是我的护照，能帮我办入住吗？'],
        ['Thank you. Your room is twelve oh eight. Breakfast is from seven to ten.','谢谢，您的房间是 1208，早餐时间是 7 点到 10 点。','Thank you, that is all for now.','谢谢，暂时没别的了。']
      ],natural:['Yes, I have a reservation under Lin.','Could you check in for me, please?','Thank you, that is all for now.'],
      altPaths:[
        {at:0,when:'no',lines:[
          ['No problem at all — let me check our availability. How many nights will you be staying?','没问题，我帮您查一下空房。您打算住几晚？'],
          ['We do have a room available at one hundred and eighty dollars a night. Would you like to take it?','有一间空房，每晚 180 美元，您要订下来吗？'],
          ['Wonderful! May I see your passport, please? I will get your key ready.','太好了，可以看一下护照吗？我帮您准备房卡。'],
          ['All set. Your room is twelve oh eight, breakfast is from seven to ten. Enjoy your stay!','都办好了，房间 1208，早餐 7 点到 10 点，祝您入住愉快！']
        ]}
      ]},
    {id:'s02',cat:'旅行',place:'咖啡店点单',who:'咖啡师 Mia',icon:'☕',unlock:'点一杯咖啡',
      turns:[
        ['Hi there! What can I get for you today?','嗨！今天想喝点什么？','Could I have a latte, please?','请给我一杯拿铁。'],
        ['Got it. Hot or iced? Any milk or sugar?','好的，热的还是冰的？加奶或糖吗？','Iced, with a little milk, no sugar, please.','冰的，加一点奶，不加糖，谢谢。'],
        ['Here is your iced latte with a little milk and no sugar. Enjoy!','这是您的冰拿铁，加一点奶、不加糖，请用～','Thank you so much!','非常感谢！']
      ],natural:['Could I have a latte, please?','Iced with a little milk, no sugar.','Thank you so much!']},
    {id:'s03',cat:'旅行',place:'机场值机',who:'柜台 Amy',icon:'✈',unlock:'机场值机托运',
      turns:[
        ['Good morning. May I see your passport and booking?','早上好，可以出示护照和订单吗？','Here you go. I have one suitcase to check in.','给您，我有一件行李要托运。'],
        ['Your seat is fourteen A, by the window. Boarding starts at nine twenty.','您的座位是 14A 靠窗，9:20 开始登机。','Which gate should I go to?','我该去哪个登机口？'],
        ['Gate B twelve. Have a wonderful trip!','B12 登机口，祝您旅途愉快！','Thank you, have a nice day!','谢谢，祝您愉快！']
      ],natural:['Here you go. I have one suitcase to check in.','Which gate should I go to?','Thank you, have a nice day!']},
    {id:'s04',cat:'旅行',place:'餐厅点餐',who:'服务员 Leo',icon:'♧',unlock:'餐厅点餐买单',
      turns:[
        ['Welcome! Can I start you off with something to drink?','欢迎！先来点喝的吗？','Could I have the menu, please?','可以给我菜单吗？'],
        ['Of course. Our fish is very popular — are you ready to order?','当然，我们的鱼很受欢迎，您准备好点餐了吗？','What do you recommend? Is this spicy?','有什么推荐？这个辣吗？'],
        ['I recommend the fish. Not spicy at all. It will be ready soon.','我推荐鱼，一点都不辣，马上就好。','It is delicious. Could we have the bill, please?','很好吃，可以结账吗？']
      ],natural:['Could I have the menu, please?','What do you recommend? Is this spicy?','Could we have the bill, please?']},
    {id:'s05',cat:'旅行',place:'问路与地铁',who:'路人 Sam',icon:'⌖',unlock:'问路与打车',
      turns:[
        ['Hi, can I help you?','嗨，需要帮忙吗？','Excuse me, where is the nearest station?','打扰一下，最近的车站在哪？'],
        ['Go straight and turn left at the corner.','直走，在拐角左转。','Is it far from here? How long does it take?','离这里远吗？要多久？'],
        ['About ten minutes on foot.','走路大概十分钟。','Thank you for your help!','谢谢你的帮助！']
      ],natural:['Excuse me, where is the nearest station?','Is it far from here?','Thank you for your help!']},
    {id:'s06',cat:'旅行',place:'打车去酒店',who:'司机 Ken',icon:'◈',unlock:'问路与打车',
      turns:[
        ['Where to, madam?','去哪儿，女士？','Please take me to this address.','请带我去这个地址。'],
        ['Sure. It will take about twenty minutes.','好的，大约二十分钟。','Could you turn on the meter, please?','可以打表吗？'],
        ['Of course. Here we are — that is thirty dollars.','当然，到了，一共 30 美元。','Can I pay by card?','可以刷卡吗？']
      ],natural:['Please take me to this address.','Could you turn on the meter, please?','Can I pay by card?']},
    {id:'s07',cat:'旅行',place:'酒店退房',who:'前台 Luna',icon:'♡',unlock:'独立办退房与账单核对',
      turns:[
        ['Good morning! Are you checking out today?','早上好！您今天退房吗？','Yes, I am. Could I have the bill, please?','是的，可以给我账单吗？'],
        ['Here it is. Would you like to keep your luggage for a few hours?','这是账单，需要帮您寄存几小时行李吗？','Yes, please. How long can you keep it?','好呀，能寄存多久？'],
        ['No problem at all — we can keep your luggage until three pm. Have a safe trip!','没问题，行李可以寄存到下午三点，祝您一路平安！','Thank you for your help.','谢谢你的帮助。']
      ],natural:['Yes, I am. Could I have the bill, please?','Yes, please. How long can you keep it?','Thank you for your help.'],
      altPaths:[
        {at:0,when:'no',lines:[
          ['No problem — are you extending your stay, or just checking the bill today?','没关系，是想续住，还是今天先看看账单？'],
          ['I see. Your current balance is one hundred and eighty dollars. Would you like to settle it now?','明白了，目前账单是 180 美元，要现在结账吗？'],
          ['Sure thing. Let me know if you need anything else.','好的，有需要随时叫我。']
        ]}
      ]},
    {id:'s08',cat:'旅行',place:'购物试穿',who:'店员 Chloe',icon:'♧',unlock:'购物与退税',
      turns:[
        ['Hello! Are you looking for anything in particular?','您好！在找什么特别的东西吗？',"I'm just looking, thank you.",'我只是看看，谢谢。'],
        ['This jacket is on sale today. Would you like to try it on?','这件外套今天打折，要试穿吗？','Yes, please. Do you have a bigger size?','好的，有大一号的吗？'],
        ['Here you go. It looks great on you!','给您，穿起来很好看！','How much is this? Can I pay by card?','多少钱？可以刷卡吗？']
      ],natural:["I'm just looking, thank you.",'Do you have a bigger size?','Can I pay by card?'],
      altPaths:[
        {at:0,when:'no',lines:[
          ['No problem at all — I am happy to show you around. This jacket is on sale today, would you like to try it on?','没关系，我带您随便逛～这件夹克今天特价，要试试吗？'],
          ['Here is a bigger size. It looks great on you!','给您大一号，穿起来很合身！'],
          ['It is forty dollars, twenty percent off today. Would you like to pay by card?','40 美元，今天打八折，要刷卡吗？']
        ]}
      ]
},
    {id:'s09',cat:'旅行',place:'退税与开票',who:'柜台 Ben',icon:'◇',unlock:'购物与退税',
      turns:[
        ['Do you need a tax refund form?','需要退税单吗？','Yes, please. Could I get a receipt as well?','要的，可以再给我一张收据吗？'],
        ['Sure, here is your receipt. May I see your passport?','好的，这是收据。可以出示护照吗？','Here is my passport. Where do I go next?','给您护照，接下来去哪儿？'],
        ['Just go to the counter on your left.','去左边的柜台就好。','Thank you so much!','非常感谢！']
      ],natural:['Yes, please. Could I get a receipt as well?','Here is my passport. Where do I go next?','Thank you so much!'],
      altPaths:[
        {at:0,when:'no',lines:[
          ['No problem — are you here for a purchase receipt or something else?','没关系，您是需要购物收据，还是办别的事？'],
          ['Here is your receipt. May I see your passport?','这是收据，可以出示护照吗？'],
          ['Just go to the counter on your left.','去左边的柜台就好。']
        ]}
      ]},
    {id:'s10',cat:'旅行',place:'航班延误改签',who:'地勤 Nina',icon:'✈',unlock:'处理突发改签',
      turns:[
        ['I am sorry, your flight has been delayed.','不好意思，您的航班延误了。','Could you help me rebook?','能帮我改签吗？'],
        ['We can move you to the five thirty flight.','可以帮您改到 5:30 的航班。','That works for me. Which gate should I go to?','可以，我该去哪个登机口？'],
        ['Gate C eight. Sorry for the inconvenience.','C8 登机口，给您带来不便很抱歉。','Thank you for your help.','谢谢你的帮助。']
      ],natural:['Could you help me rebook?','That works for me. Which gate should I go to?','Thank you for your help.']},
    {id:'s11',cat:'旅行',place:'行李丢失',who:'行李服务台 Ray',icon:'⚑',unlock:'处理突发改签',
      turns:[
        ['How can I help you?','有什么可以帮您？','My luggage is missing. It did not arrive.','我的行李没到，丢了。'],
        ['I am sorry. Could you show me your baggage tag?','很抱歉，可以出示行李牌吗？','Here it is. What should I do now?','给您，我现在该做什么？'],
        ['Please keep this tag. We will deliver your bag to your hotel tonight.','请收好行李牌，今晚会把行李送到您酒店。','Thank you. Please keep me posted.','谢谢，有消息请通知我。']
      ],natural:['My luggage is missing. It did not arrive.','Here it is. What should I do now?','Thank you. Please keep me posted.']},
    {id:'s12',cat:'旅行',place:'药店买药',who:'药剂师 Anna',icon:'✚',unlock:'处理突发改签',
      turns:[
        ['Hello, what can I do for you?','您好，需要什么？',"I don't feel very well. I have a headache.",'我有点不舒服，头疼。'],
        ['Do you have any allergies?','您有过敏史吗？','I am allergic to nuts. Is this safe for me?','我对坚果过敏，这个我能吃吗？'],
        ['Yes, it is safe. Take one every six hours.','可以，每六小时吃一片。','Thank you for your help.','谢谢你的帮助。']
      ],natural:["I don't feel very well.",'I am allergic to nuts. Is this safe for me?','Thank you for your help.'],
      altPaths:[
        {at:1,when:'no',lines:[
          ['Great, this medicine is safe for you. Take one every six hours with water.','那就好，这个药您可以吃，每六小时配水服一片。'],
          ['Make sure you drink plenty of water. Let me know if you feel worse.','记得多喝水，如果不舒服加重随时告诉我。']
        ]}
      ]
},
    {id:'s13',cat:'旅行',place:'证件遗失求助',who:'工作人员 Olivia',icon:'♡',unlock:'处理突发改签',
      turns:[
        ['Hello, how can I help you today?','您好，有什么可以帮您？','I have lost my passport. What should I do?','我护照丢了，该怎么办？'],
        ['Do you have a copy or a photo of it?','您有复印件或照片吗？','Yes, I have a photo on my phone.','有，我手机里有照片。'],
        ['Let us fill out the form together. We will help you.','我们一起填表，会协助您补办。','Thank you for your patience.','谢谢您的耐心帮助。']
      ],natural:['I have lost my passport. What should I do?','Yes, I have a photo on my phone.','Thank you for your patience.']},
    {id:'s14',cat:'旅行',place:'景点购票入场',who:'售票员 Max',icon:'✦',unlock:'问路与打车',
      turns:[
        ['Welcome! How many tickets would you like?','欢迎！要买几张票？','Two tickets, please. How much is it?','两张，多少钱？'],
        ['Twenty dollars each. Are you a student?','每张 20 美元，您是学生吗？','No, I am not. Can I pay by card?','不是，可以刷卡吗？'],
        ['Of course. Here are your tickets. The entrance is straight ahead.','当然，这是您的票，入口直走就到。','Thank you very much!','非常感谢！']
      ],natural:['Two tickets, please. How much is it?','No, I am not. Can I pay by card?','Thank you very much!'],
      altPaths:[
        {at:1,when:'yes',lines:[
          ['Nice — students get a discount, so it is fifteen dollars each. Can I pay by card?','太好了，学生票每张 15 美元，可以刷卡吗？'],
          ['Of course. Here are your tickets. The entrance is straight ahead.','当然，这是您的票，入口直走就到。']
        ]}
      ]},
    {id:'s15',cat:'旅行',place:'与当地人闲聊',who:'咖啡馆邻座 Lily',icon:'♥',unlock:'旅行深度聊天',
      turns:[
        ['Hi! Is this seat free?','嗨！这个座位有人吗？','Yes, please sit down. Is it your first time here?','没有，请坐，你第一次来这里吗？'],
        ['Yes, it is my first trip to this city. It is beautiful!','是的，第一次来，这座城市真美！','I know, right? How was your weekend?','对吧！你周末过得怎么样？'],
        ['I went for a walk by the river. What do you do for fun?','我去河边散步了，你平时有什么爱好？','I love photography. Let us keep in touch!','我喜欢摄影，保持联系吧！']
      ],natural:['Yes, please sit down.','It is my first trip to this city.','What do you do for fun?']},

    {id:'s16',cat:'工作',place:'项目进度同步',who:'海外同事 Emma',icon:'✿',unlock:'说明进度与卡点',
      turns:[
        ['Morning! Could you give me a quick update on your project?','早上好！能简单同步一下项目进度吗？',"Sure. I've finished the first draft and we are testing now.",'好的，初稿写完了，现在在测试。'],
        ['That sounds good. Is anything blocking you?','听起来不错，有卡住的地方吗？','We need one more day for the final check.','最终确认还需要一天。'],
        ['Okay, let me know when it is ready.','好，弄好了告诉我。','I will keep you posted. Thanks!','有进展我会同步你，谢谢！']
      ],natural:["I've finished the first draft.",'We need one more day for the final check.','I will keep you posted.'],
      altPaths:[
        {at:1,when:'no',lines:[
          ['Great to hear! When do you expect to wrap up?','太好了！预计什么时候能完成？'],
          ['Perfect — let me know as soon as it is ready.','好的，做好了马上告诉我。']
        ]}
      ]
},
    {id:'s17',cat:'工作',place:'约会议时间',who:'同事 Tom',icon:'◷',unlock:'发一条英文消息',
      turns:[
        ['Hi! Are you free for a quick sync this week?','嗨！这周有空快速同步一下吗？','Yes, I am. When works for you?','有空，你什么时候方便？'],
        ['How about Thursday afternoon at three?','周四下午三点怎么样？','Let us meet at three thirty. That works for me.','三点半吧，我这边可以。'],
        ['Great, I will send the invite.','好，我发会议邀请。','Could you confirm the time? Thanks!','能确认一下时间吗？谢谢！']
      ],natural:['Yes, I am. When works for you?','Let us meet at three thirty. That works for me.','Could you confirm the time? Thanks!'],
      altPaths:[
        {at:0,when:'no',lines:[
          ['No worries at all — how about next week instead? Which day works better for you?','完全没关系，那下周怎么样？哪天更方便？'],
          ['Thursday morning at ten works well on our side. Does that suit you?','我们这边周四上午十点方便，您看可以吗？'],
          ['Great, I will send the invite and put it on the calendar.','好，我发会议邀请并加到日历里。']
        ]}
      ]},
    {id:'s18',cat:'工作',place:'邮件往来确认',who:'客户 Anna',icon:'✉',unlock:'写清楚一封邮件',
      turns:[
        ['Hi, I have attached the plan for your review.','你好，方案已附上，请查收。','Thanks! I will read it this afternoon.','谢谢！我下午看一下。'],
        ['Just following up — did you have a chance to review it?','跟进一下，您有机会看方案了吗？','Yes, it looks good. Could we schedule a short call?','看过了，挺好的，能约个简短电话吗？'],
        ['Of course. Friday afternoon works for me.','当然，周五下午我可以。','Great, let us do Friday afternoon. Thank you!','好，那就周五下午，谢谢！']
      ],natural:['Thanks! I will read it this afternoon.','Yes, it looks good. Could we schedule a short call?','Great, let us do Friday afternoon. Thank you!']},
    {id:'s19',cat:'工作',place:'主持 5 分钟短会',who:'团队 Alex / Maya',icon:'◈',unlock:'主持 5 分钟短会',
      turns:[
        ['Shall we get started? Today we will cover three items.','我们可以开始了吗？今天讲三件事。',"Here's where we are right now on the launch plan.",'目前上线方案的进展是这样。'],
        ['Is anything blocking the team?','团队有卡住的地方吗？','No major blockers. We need one more day for testing.','没有大阻碍，测试还需要一天。'],
        ["Great. Let's agree on the next step and wrap up.",'好，我们定下下一步就结束。',"Thanks everyone, that's a wrap.",'谢谢大家，今天就到这里。']
      ],natural:['Shall we get started?',"Here's where we are right now.",'Thanks everyone, that is a wrap.'],
      altPaths:[
        {at:1,when:'no',lines:[
          ['Great, no blockers. What is our next step?','很好，没有卡点。下一步怎么走？'],
          ['Sounds good. Let us agree on the owner and wrap up.','好的，我们定好负责人就结束。']
        ]}
      ]
},
    {id:'s20',cat:'工作',place:'听懂会议要点',who:'经理 David',icon:'◷',unlock:'听懂会议要点',
      turns:[
        ['We are moving the review to Thursday and need your slides by Tuesday.','评审改到周四，周二前需要你的幻灯片。','Sorry, could you repeat the last part?','抱歉，最后一部分能重复吗？'],
        ['Slides by Tuesday, review on Thursday.','周二交幻灯片，周四评审。','That works for me. Could you confirm the time?','我这边可以，能确认一下时间吗？'],
        ['Thursday at three thirty.','周四三点半。','Thank you, I will send it by Tuesday.','谢谢，我周二前发过去。']
      ],natural:['Sorry, could you repeat the last part?','That works for me.','I will send it by Tuesday.']},
    {id:'s21',cat:'工作',place:'请求同事帮忙',who:'同事 Jack',icon:'♡',unlock:'请求同事帮忙',
      turns:[
        ['Hey, do you have a minute?','嘿，现在方便吗？','Yes, sure. What is it?','方便，怎么啦？'],
        ['I am stuck on the report. Could you take a look when you have a minute?','我报告卡住了，方便时帮我看一下好吗？','Of course. Send it over and I will check today.','当然，发过来我今天看。'],
        ['Thanks a lot! No rush if you are busy.','太感谢啦，忙的话不用急。','Happy to help anytime!','随时乐意帮忙！']
      ],natural:['Yes, sure. What is it?','Of course. Send it over and I will check today.','Happy to help anytime!'],
      altPaths:[
        {at:0,when:'no',lines:[
          ['No problem at all — when is a good time for you?','完全没问题，您什么时候方便？'],
          ['I am stuck on the report. Could you take a look then?','我报告卡住了，到时候能帮我看一下吗？'],
          ['Thanks a lot! No rush if you are busy.','太感谢啦，忙的话不用急。']
        ]}
      ]},
    {id:'s22',cat:'工作',place:'汇报延期原因',who:'客户 Anna',icon:'✉',unlock:'说明进度与卡点',
      turns:[
        ['Hi, is the report ready yet?','嗨，报告好了吗？','Apologies for the short delay. We need one more day.','抱歉稍有延误，我们还需要一天。'],
        ['I see. What is causing the delay?','了解，是什么原因？','We are doing a final check. I will send it by Friday afternoon.','我们在做最终核查，周五下午前发给您。'],
        ['Thanks for letting me know.','谢谢告知。','Thank you for your patience.','感谢您的耐心。']
      ],natural:['Apologies for the short delay.','I will send it by Friday afternoon.','Thank you for your patience.']},
    {id:'s23',cat:'工作',place:'表达不同意见',who:'同事 Maya',icon:'✿',unlock:'表达观点与协商',
      turns:[
        ['I think we should launch everything next Monday.','我觉得下周一全部上线吧。','I see your point, but we have limited time for testing.','我理解你的意思，不过测试时间有限。'],
        ['What would you suggest?','那你建议呢？',"I'd prefer to keep it simple and launch in two phases.",'我更倾向于简单点，分两期上线。'],
        ['That makes sense. Let us agree on the next step.','有道理，我们定下下一步吧。','Could we try another option if needed?','需要的话还能试别的方案吗？']
      ],natural:['I see your point, but we have limited time.',"I'd prefer to keep it simple.",'That makes sense.']},
    {id:'s24',cat:'工作',place:'确认任务分工',who:'同事 Emma',icon:'◈',unlock:'说明进度与卡点',
      turns:[
        ['Let us split the work. I can handle the slides.','我们分一下工，我来做幻灯片。','Sounds good to me. I will take the data part.','我没问题，我负责数据部分。'],
        ['Great. When can you send your part?','好，你什么时候能发来？','I will send the file over right away.','我马上把文件发过去。'],
        ['Perfect. Thanks for the quick reply.','太好了，谢谢快速回复。','I will keep you posted.','有进展我会同步你。']
      ],natural:['Sounds good to me.','I will send the file over right away.','I will keep you posted.']},
    {id:'s25',cat:'工作',place:'客户电话接听',who:'客户 Mr. Lee',icon:'☎',unlock:'听懂会议要点',
      turns:[
        ['Hello, may I speak to the project owner?','您好，请问项目负责人方便接电话吗？','This is Lin speaking. How can I help you?','我是 Lin，有什么可以帮您？'],
        ['I have a question about the delivery time.','我想问一下交付时间。','Could you say that again, please?','可以再说一遍吗？'],
        ['Sure — when can you deliver the report?','好的，报告什么时候能交付？','We are sending it by Friday.','我们周五之前发过去。']
      ],natural:['This is Lin speaking. How can I help you?','Could you say that again, please?','We are sending it by Friday.']},
    {id:'s26',cat:'工作',place:'面试自我介绍',who:'面试官 Sarah',icon:'★',unlock:'15 分钟无脚本对话',
      turns:[
        ['Could you tell me a little about yourself?','能简单介绍一下自己吗？','Let me introduce myself. I work in product design.','我介绍一下自己，我做产品设计。'],
        ['What are you responsible for now?','目前主要负责什么？',"I'm responsible for the launch plan and the design system.",'我负责上线计划与设计体系。'],
        ['Why are you interested in this role?','为什么对这个岗位感兴趣？','I admire your focus on craft, and this role fits my experience.',"我很认可你们对品质的追求，这个岗位也很契合我的经验。"]
      ],natural:['Let me introduce myself. I work in product design.',"I'm responsible for the launch plan and the design system.",'I admire your focus on craft, and this role fits my experience.']},
    {id:'s27',cat:'工作',place:'跨时区约时间',who:'纽约同事 Chris',icon:'◷',unlock:'约跨时区会议',
      turns:[
        ['What time works best for you on Thursday?','周四你几点方便？','Let us meet at three thirty my time. Is that okay?','按我的时间三点半见，可以吗？'],
        ['That is a bit early for me. Could we move it later?','对我有点早，能晚一点吗？','Could we move it to Thursday afternoon? Say four thirty?','改到周四下午四点半可以吗？'],
        ['Four thirty works great. See you then!','四点半很好，到时候见！','That works for me. See you then!','我这边可以，到时候见！']
      ],natural:['What time works best for you?','Could we move it to four thirty?','That works for me. See you then!']},
    {id:'s28',cat:'工作',place:'版本发布说明',who:'团队 Alex',icon:'⚑',unlock:'写周报与项目说明',
      turns:[
        ['Are we ready for the release tomorrow?','明天可以发布吗？',"I've finished the first draft of the release note.",'发布说明初稿我写完了。'],
        ['Anything we should watch out for?','有什么需要特别注意的吗？','We tested the login flow — no issues so far.','我们测了登录流程，目前没问题。'],
        ['Great, thanks for the update!','太好了，谢谢同步！','I will keep you posted if anything changes.','有变化我会随时同步。']
      ],natural:["I've finished the first draft of the release note.",'We tested the login flow — no issues so far.','I will keep you posted if anything changes.'],
      altPaths:[
        {at:0,when:'no',lines:[
          ['Not yet — what is still left to do?','还没准备好，还差什么？'],
          ['I see. Let us set a clear time for the remaining checks.','明白，我们把剩下的检查定个明确时间。'],
          ['Great, thanks for the honest update.','好，谢谢你如实同步。']
        ]}
      ]},
    {id:'s29',cat:'工作',place:'复盘与致谢',who:'同事 Tom / Emma',icon:'♡',unlock:'写周报与项目说明',
      turns:[
        ['That was a smooth launch. What went well?','这次上线很顺利，哪些做得好？','I think the early testing really helped.','我觉得提前测试帮了大忙。'],
        ['What should we do differently next time?','下次有什么可以改进的？','We should start testing even earlier next time.','下次应该更早开始测试。'],
        ['Sure. Thanks everyone for the great work!','好，谢谢大家辛苦了！','Many thanks for your support. Happy to help anytime.','谢谢支持，随时乐意帮忙。']
      ],natural:['I think the early testing really helped.','We should start testing even earlier next time.','Many thanks for your support. Happy to help anytime.']},
    {id:'s30',cat:'工作',place:'协商替代方案',who:'客户 Anna',icon:'✉',unlock:'主持会议并处理争议',
      turns:[
        ['We would like to add three more features before Friday.','我们希望周五前再加三个功能。','I see your point, but we have limited time.','我理解您的想法，不过时间有限。'],
        ['What would you suggest?','你有什么建议？','Could we try another option? From my point of view, we can launch one first.','能试试别的方案吗？在我看来可以先上一个。'],
        ['That makes sense. Let us agree on the next step.','有道理，我们定下下一步吧。','Sounds good to me. I will send the plan by Friday.','我没问题，周五前发方案给您。']
      ],natural:['I see your point, but we have limited time.','Could we try another option?','Sounds good to me.']}
  ],
  emails: [
    {name:'约会议',draft:'想告诉同事明天下午 3 点开个项目同步会，请他先看一下附件里的方案。',
    writeHint:'要写清：明天下午 3 点 + 请对方看附件/方案', starter:'Hi Tom, could we',
    writeKeys:[{re:/(three|3)\s*(pm|afternoon)|at\s+three|tomorrow/i,tip:'明天下午 3 点',add:'Please check the file.'},{re:/(file|plan|attachment|attached|review|check|look)/i,tip:'请对方先看附件里的方案',add:'Please check the file.'}],
      tiers:[
        {b:'能懂',cls:'a',note:'简单直接，零基础也写得出来',en:'Hi Tom, we have a meeting tomorrow at three pm. Please check the file.',reply:'Hi! Thanks for the note. I will read the file before the meeting. What time will it end?'},
        {b:'自然',cls:'b',note:'职场里最常见、最顺口的写法',en:'Hi Tom, could we sync on the project tomorrow at three pm? I have attached the plan for your review.',reply:'Hi! That works for me. I will take a look at the plan this afternoon and share my comments.'},
        {b:'地道',cls:'c',note:'更礼貌、更有分寸感',en:'Hi Tom, hope you are well. Would three pm tomorrow work for a quick project sync? I have attached the draft so you can review it ahead of time.',reply:'Hi! Three pm works perfectly. Thanks for sending the draft over — I will review it and come prepared.'}
      ],quick:['Yes, three pm works for me.','Could we make it three thirty?','I will check it before the meeting.']},
    {name:'进度与改期',draft:'想跟客户说这个方案还需要一天确认，周五再发给他，不好意思让他等。',
    writeHint:'要写清：还需要一天 + 周五发 + 一句道歉', starter:'Hi Anna, we need',
    writeKeys:[{re:/(one more day|another day|tomorrow|friday)/i,tip:'还需要一天 / 周五发',add:'I will send it on Friday.'},{re:/(friday|send)/i,tip:'周五再发给他',add:'I will send it on Friday.'},{re:/(sorry|apolog)/i,tip:'一句道歉',add:'Sorry for the delay!'}],
      tiers:[
        {b:'能懂',cls:'a',note:'先把意思说清楚就很好',en:'Hi Anna, we need one more day. I will send it on Friday. Sorry!',reply:'No problem at all, thanks for letting me know. Talk on Friday!'},
        {b:'自然',cls:'b',note:'道歉得体，不卑不亢',en:'Hi Anna, we need one more day to double-check the plan. I will send it over on Friday. Sorry for the delay!',reply:'Thanks for the update. Friday is fine — just let me know if anything changes.'},
        {b:'地道',cls:'c',note:'显得专业又可靠',en:'Hi Anna, thank you for your patience. We are doing a final check on the plan and will send it across by Friday afternoon. Apologies for the short delay.',reply:'Appreciate the heads-up. Friday afternoon works well, thank you!'}
      ],quick:['Thank you for your patience.','I will send it by Friday.','Sounds good, talk soon.']},
    {name:'感谢与跟进',draft:'想感谢对方昨天的帮助，顺便问下周还有没有需要我配合的地方。',
    writeHint:'要写清：感谢昨天的帮助 + 问下周要不要配合', starter:'Hi Jack, thank you',
    writeKeys:[{re:/(thank|thanks|appreciate)/i,tip:'感谢昨天的帮助',add:'Thank you for your help yesterday.'},{re:/(next week|support|help|need)/i,tip:'问下周还要不要配合',add:'Let me know if you need anything next week.'}],
      tiers:[
        {b:'能懂',cls:'a',note:'三句话就够用',en:'Hi Jack, thank you for your help yesterday. Do you need anything next week?',reply:'You are welcome! I will let you know if I need anything next week.'},
        {b:'自然',cls:'b',note:'温和又得体',en:'Hi Jack, thanks so much for your help yesterday. Let me know if there is anything I can support next week!',reply:'Really appreciate that. I will keep you posted as things move forward.'},
        {b:'地道',cls:'c',note:'适合长期协作的语气',en:'Hi Jack, many thanks for your support yesterday — it really helped move things along. Please feel free to reach out if there is anything I can help with next week.',reply:'That means a lot, thank you! I will certainly keep you in the loop.'}
      ],quick:['You are very welcome!','Happy to help anytime.','Keep me posted, please.']},
    {name:'请求协助',draft:'想请同事今天下班前帮我看一下设计稿，并给一点反馈。',
    writeHint:'要写清：请对方看设计稿 + 今天下班前 + 要反馈', starter:'Hi Maya, could you',
    writeKeys:[{re:/(design|draft|file)/i,tip:'请对方看设计稿',add:'Could you take a look at my design?'},{re:/(today|end of day|before|eod)/i,tip:'今天下班前',add:'Could you do that before end of day?'},{re:/(feedback|comment|note|opinion|thought)/i,tip:'请对方给点反馈',add:'I would love your feedback.'}],
      tiers:[
        {b:'能懂',cls:'a',note:'礼貌又简洁',en:'Hi Maya, could you check my design today? I need your feedback.',reply:'Sure! I will take a look after lunch and send you my notes.'},
        {b:'自然',cls:'b',note:'给出明确截止时间',en:'Hi Maya, could you take a look at the design when you have a minute? I would love your feedback before end of day.',reply:'Of course, I will review it this afternoon and get back to you.'},
        {b:'地道',cls:'c',note:'体谅对方、不施压',en:'Hi Maya, would you mind reviewing the latest design when you get a chance? Your feedback before end of day would be really helpful — no rush if you are swamped.',reply:'Happy to help! I will squeeze it in this afternoon.'}
      ],quick:['Thank you so much!','No rush at all.','Let me know what you think.']},
    {name:'确认分工',draft:'想跟团队确认：我负责方案初稿，同事负责数据，周三前各自交第一版。',
    writeHint:'要写清：谁做什么 + 周三前交第一版', starter:'Hi team, I will',
    writeKeys:[{re:/(draft|write|own|data|take|handle|do)/i,tip:'谁负责哪一块',add:'I will write the draft and Emma will do the data.'},{re:/(wednesday|by|before)/i,tip:'周三前交第一版',add:'Let us share first versions by Wednesday.'}],
      tiers:[
        {b:'能懂',cls:'a',note:'把分工说清楚',en:'Hi team, I will write the draft. Emma will do the data. Please send your part by Wednesday.',reply:'Got it! I will send my part by Wednesday afternoon.'},
        {b:'自然',cls:'b',note:'清晰、协作感强',en:'Hi team, quick note on the split: I will own the draft and Emma will take the data. Let us share first versions by Wednesday.',reply:'Sounds good to me. I will have the data ready by Wednesday.'},
        {b:'地道',cls:'c',note:'适合跨时区团队',en:'Hi team, to keep us aligned: I will put together the first draft, while Emma handles the data section. Could we aim to exchange first versions by Wednesday end of day?',reply:'Thanks for laying that out. Wednesday end of day works perfectly.'}
      ],quick:['Sounds good to me.','I will send it by Wednesday.','Thanks for the clear plan.']},
    {name:'出差与行程',draft:'想告诉客户我下周二到东京，周三上午可以去他们办公室拜访。',
    writeHint:'要写清：下周二到东京 + 周三上午拜访办公室', starter:'Hi Ken, I will be',
    writeKeys:[{re:/(tokyo|arrive|trip|be in)/i,tip:'下周二到东京',add:'I will be in Tokyo next Tuesday.'},{re:/(wednesday|visit|office|meet)/i,tip:'周三上午去办公室拜访',add:'Can I visit your office on Wednesday morning?'}],
      tiers:[
        {b:'能懂',cls:'a',note:'信息完整就够',en:'Hi Ken, I will be in Tokyo next Tuesday. Can I visit your office on Wednesday morning?',reply:'Welcome to Tokyo! Wednesday morning works great. See you then.'},
        {b:'自然',cls:'b',note:'商务出差常用',en:'Hi Ken, I will be in Tokyo next Tuesday for a short trip. Would it be possible to stop by your office on Wednesday morning?',reply:'That would be lovely. Let us say ten am on Wednesday.'},
        {b:'地道',cls:'c',note:'更正式周到',en:'Hi Ken, I am travelling to Tokyo next Tuesday and would welcome the chance to meet in person. Would Wednesday morning suit your schedule for a short visit to your office?',reply:'Delighted to hear that. Wednesday at ten am suits us well.'}
      ],quick:['Wednesday morning works for me.','Thank you, see you then!','I will confirm my flight soon.']}
  ],
  helpPhrases: [
    {k:['花生','过敏'],t:['I am allergic to peanuts.','I have a peanut allergy.','I cannot have peanuts — I am allergic to them.']},
    {k:['海鲜','过敏'],t:['I am allergic to seafood.','I have a seafood allergy.','I need to avoid seafood, I am allergic to it.']},
    {k:['乳糖','牛奶','过敏'],t:['I am lactose intolerant.','I cannot drink milk.','I have a lactose intolerance, so I avoid dairy.']},
    {k:['坚果','过敏'],t:['I am allergic to nuts.','I have a nut allergy.','Please make sure there are no nuts in it.']},
    {k:['素食','不吃肉'],t:['I am vegetarian.','I do not eat meat.','I follow a vegetarian diet, so no meat or fish, please.']},
    {k:['不吃辣','太辣'],t:['Not spicy, please.','I cannot eat spicy food.','Could you make it mild? I am not used to spicy food.']},
    {k:['少盐','少油'],t:['Less salt, please.','Could you make it with less oil?','Could you go easy on the salt and oil, please?']},
    {k:['不要葱','不要香菜','香菜'],t:['No spring onion, please.','Could you leave out the coriander?','I would appreciate it without onion or coriander.']},
    {k:['打包','带走'],t:['Can I take this to go?','Could I get this as takeaway?','Could you pack this for me to take away, please?']},
    {k:['分账','AA','各付各'],t:['Can we split the bill?','Could we pay separately?','Would it be possible to split the bill between us?']},
    {k:['肚子疼','胃疼'],t:['I have a stomachache.','My stomach hurts.','I have been having stomach pain since this morning.']},
    {k:['发烧'],t:['I have a fever.','I feel like I have a fever.','I think I have a fever and I feel quite weak.']},
    {k:['感冒','咳嗽'],t:['I have a cold.','I have a cough.','I think I caught a cold and I cannot stop coughing.']},
    {k:['药房','买药','需要药'],t:['Where is the nearest pharmacy?','I need some medicine.','Could you tell me where I can buy some medicine?']},
    {k:['医院','看医生'],t:['I need to see a doctor.','Where is the nearest hospital?','Could you help me find a doctor? I am not feeling well.']},
    {k:['急救','救命啊'],t:['Could you help me, please?','I need help right now.','Excuse me, I need urgent help — could you call someone for me?']},
    {k:['行李','丢了','没到'],t:['My luggage is missing.','I cannot find my suitcase.','My bag did not arrive — could you help me trace it?']},
    {k:['航班','延误','晚点'],t:['My flight is delayed.','The flight has been pushed back.','My flight has been delayed and I may miss my connection.']},
    {k:['改签'],t:['I would like to change my flight.','Can I reschedule my flight?','Could you help me rebook this flight for a later time?']},
    {k:['转机','中转'],t:['I have a connecting flight.','I need to transfer to another flight.','I am transferring to another flight — where should I go?']},
    {k:['登机口'],t:['Where is the gate?','Which gate is my flight?','Could you tell me which boarding gate I should go to?']},
    {k:['托运','超重'],t:['I have one bag to check in.','My bag is overweight.','I would like to check in this suitcase — is it over the weight limit?']},
    {k:['随身','手提'],t:['This is my carry-on.','I only have hand luggage.','I am just carrying this small bag on board.']},
    {k:['海关','申报','入境'],t:['I am here for business.','I have nothing to declare.','I am travelling for work and staying for five days.']},
    {k:['换房','太吵','吵'],t:['Can I change rooms?','It is too noisy in this room.','Could I move to a quieter room? The noise is keeping me awake.']},
    {k:['空调','坏了'],t:['The air conditioner is not working.','The AC is broken.','I am afraid the air conditioning is not working properly.']},
    {k:['热水','没有热水'],t:['There is no hot water.','The hot water is not working.','Could you check the hot water? It is coming out cold.']},
    {k:['延迟退房','晚点退','晚退房'],t:['Can I check out late?','Could I have a late checkout?','Would it be possible to extend my checkout by two hours?']},
    {k:['寄存','存行李'],t:['Can I leave my luggage here?','Could you store my bag for a few hours?','I will check out now — could you keep my suitcase until this evening?']},
    {k:['发票','收据'],t:['Could I have a receipt, please?','I need an invoice.','Could you issue a receipt for my stay, please?']},
    {k:['无线网','Wi-Fi','wifi','密码'],t:['What is the Wi-Fi password?','The Wi-Fi is not working.','Could you give me the Wi-Fi password? I cannot connect.']},
    {k:['打车','出租车'],t:['Please take me to the airport.','Could you take me to this address?','I need to get to this address — could you take me there, please?']},
    {k:['堵车'],t:['There is a lot of traffic.','We are stuck in traffic.','It looks like we are stuck in a traffic jam.']},
    {k:['地铁','票'],t:['Where can I buy a subway ticket?','How do I buy a metro ticket?','Could you tell me how to get a ticket for the underground?']},
    {k:['迷路'],t:['I think I am lost.','I cannot find my way.','I am afraid I am lost — could you point me in the right direction?']},
    {k:['停车'],t:['Where can I park?','Is there a parking lot nearby?','Could you tell me where the nearest car park is?']},
    {k:['多远','多久'],t:['How far is it?','How long does it take?','About how long would it take to get there?']},
    {k:['试穿'],t:['Can I try this on?','May I try this on?','Could I try this on in the fitting room?']},
    {k:['太大','太小','尺码'],t:['It is too big.','Do you have a smaller size?','This size does not fit — could you bring me one size down?']},
    {k:['打折','优惠'],t:['Is this on sale?','Is there a discount?','Are there any discounts on this item?']},
    {k:['退税'],t:['Can I get a tax refund?','Where is the tax refund desk?','I would like to claim a tax refund — could you help me with the form?']},
    {k:['刷卡','现金','支付宝'],t:['Can I pay by card?','Do you take cash?','Could I pay by credit card, please?']},
    {k:['退货','换货','退款'],t:['Can I return this?','I would like a refund.','Could I exchange this for another size? I have the receipt.']},
    {k:['还没做完','还没好','没完成'],t:['It is not finished yet.','I am still working on it.','I am afraid it is not ready yet — I should finish it by tomorrow.']},
    {k:['需要一天','再给一天','多一天'],t:['I need one more day.','Could I have one more day?','Would it be possible to have an extra day to finish this?']},
    {k:['等确认','没回复','在等'],t:['I am waiting for confirmation.','I have not heard back yet.','I am still waiting to hear from the team before I can confirm.']},
    {k:['改期','改到','推迟'],t:['Can we move it to Wednesday?','Could we reschedule?','Would Wednesday work better for you instead?']},
    {k:['我负责','我来处理'],t:['I will take care of it.','I am handling this part.','I will own this part and send you an update by Wednesday.']},
    {k:['同步','更新进度'],t:['Let me give you a quick update.','Here is the latest status.','Just to keep you in the loop, we have finished the first draft.']},
    {k:['附件','发给你'],t:['I have attached the file.','Please see the attachment.','I have attached the latest version for your review.']},
    {k:['截止','deadline'],t:['When is the deadline?','We need to finish it by Friday.','Could we agree on Friday as the deadline?']},
    {k:['请假','加班'],t:['I need to take a day off.','I will work late today.','Could I take tomorrow off? I will make sure everything is covered.']},
    {k:['报销'],t:['How do I submit an expense claim?','I need to claim this expense.','Could you tell me the process for reimbursement?']},
    {k:['不清楚','不确定'],t:['I am not sure.','I am not certain about that.','I am not quite sure — let me check and get back to you.']},
    {k:['问一下','问问团队','确认一下'],t:['Let me check with the team.','I will ask and let you know.','I need to run this by the team first — I will get back to you today.']},
    {k:['稍后回复','晚点回','稍等回复'],t:['I will get back to you later.','I will reply this afternoon.','I am in a meeting right now, but I will follow up as soon as I can.']},
    {k:['听不到','共享屏幕','会议链接'],t:['I cannot hear you.','Could you share your screen?','Sorry, the audio is not coming through — could you repeat that?']},
    {k:['同意','没问题','可以呀'],t:['Sounds good.','That works for me.','I am happy with that — let us go ahead.']},
    {k:['不同意','有顾虑','不太行'],t:['I am afraid that will not work.','I have a concern about that.','I see your point, but I am not sure we can make that deadline.']},
    {k:['解释','说明一下'],t:['Let me explain.','Let me walk you through it.','To give a bit of context, we changed the plan on Monday.']},
    {k:['感谢','谢谢'],t:['Thank you so much.','Thanks for your help.','I really appreciate your support on this.']},
    {k:['抱歉','对不起','不好意思'],t:['Sorry about that.','I am sorry for the delay.','Apologies for the inconvenience — I will fix it right away.']},
    {k:['怎么用英语说','这个英文','英语怎么说'],t:['How do you say this in English?','What is this called in English?','I am not sure of the English word for this — could you tell me?']},
    {k:['忘词','忘了词','想不起来'],t:['I forgot the word.','I cannot remember the word.','I have blanked on the word — could you give me a moment?']},
    {k:['写下来','打出来'],t:['Could you write it down?','Could you type that, please?','Would you mind writing it down so I can read it?']},
    {k:['慢一点','说慢'],t:['Could you speak slower?','Please say that more slowly.','I am still learning English — could you slow down a little?']},
    {k:['再说一遍','没听清'],t:['Could you say that again?','Sorry, I did not catch that.','I am sorry, could you repeat that a little more slowly?']},
    {k:['简单一点','换简单','说简单'],t:['Could you say it in a simpler way?','Can you put it simply?','I am a beginner — could you use simpler words, please?']},
    {k:['刚学','零基础'],t:['I am just learning English.','I am a beginner in English.','I am still at a beginner level, so please bear with me.']},
    {k:['我明白了','懂了'],t:['I see.','I understand now.','Got it — thanks for explaining that clearly.']},
    {k:['让我想想','想一下'],t:['Let me think.','One moment, please.','Give me a second to put that into words.']},
    {k:['帮帮我','救场'],t:['Could you help me?','I need a little help.','Sorry, I am stuck — could you help me say this?']},
    {k:['周末','做了什么'],t:['What did you do over the weekend?','How was your weekend?','Did you get up to anything fun over the weekend?']},
    {k:['推荐','好吃','去哪'],t:['Any recommendations?','Where do you recommend?','Do you have a favourite place nearby you would recommend?']},
    {k:['天气'],t:['The weather is nice today.','It is raining a lot here.','It has been quite sunny this week, has not it?']},
    {k:['第一次来'],t:['This is my first time here.','I have never been here before.','It is my first visit — I am still getting my bearings.']},
    {k:['拍照','帮我拍'],t:['Could you take a photo for me?','Can you take a picture of us?','Would you mind taking a photo? I would really appreciate it.']}
  ],
  helpQuick: ['我对花生过敏','能换个房间吗','行李丢了','我还没做完','方便改到下周三吗','这个用英语怎么说','我忘词了','能写下来吗','请给我发票','打包带走'],
  helpFallback: [
    "I'm sorry, I don't know how to say this in English yet.",
    'Let me say it in a simpler way.',
    'Could you help me find the right words?'

  ],
  intents: [
    {id:'greet',k:['hi','hello','hey','good morning','good afternoon','good evening','nice to meet','how are you'],r:[
      ['Hello! Great to hear from you. What would you like to talk about?','你好呀！很高兴听你说话，想聊点什么？'],
      ['Hi there! I am all ears. Go ahead, say anything ♥','嗨！我在认真听，随便说点什么都可以～']
    ]},
    {id:'repeat',k:['again','repeat','slower','slowly','pardon','did not catch','didn’t catch','didnt catch','write it down'],r:[
      ['Of course — let me say that again a little more slowly.','当然，我放慢一点再说一遍。'],
      ['No problem at all. Take your time, I can repeat it as many times as you need.','完全没问题，慢慢来，你想听几遍都可以。']
    ]},
    {id:'help',k:['how do you say','what does','i do not understand','i don’t understand','help me','the word for','forget the word'],r:[
      ['Let us find the words together — tap "这句怎么说" and I will give you three ways to say it.','我们一起找这个词～点「这句怎么说」，我给你三档表达。'],
      ['You are doing great asking that. Try saying it simply, and I will help you smooth it out.','能这么问已经很棒了，先简单说，我帮你顺一下。']
    ]},
    {id:'thanks',k:['thank','thanks','appreciate','cheers'],r:[
      ["You are very welcome! Happy to help ♥",'不客气～能帮上就好'],
      ["My pleasure! Is there anything else you need?",'我的荣幸！还有别的需要吗？']
    ]},
    {id:'sorry',k:['sorry','apolog','my mistake','excuse me'],r:[
      ["No worries at all — these things happen.",'完全没关系，这种事谁都会遇到。'],
      ["Thanks for telling me. Let us sort it out together.",'谢谢你告诉我，我们一起处理。']
    ]},
    {id:'agree',k:['yes','yeah','sure','okay','ok ','great','sounds good','that works','perfect','alright','certainly','of course'],r:[
      ['Lovely, then let us go with that. What would you like next?','好，那就这么定～接下来想聊什么？'],
      ['Great! I will remember that. Shall we keep going?','太好了，我记下了，我们继续？']
    ]},
    {id:'decline',k:['no ','no.','not really','cannot','can’t','cant ','afraid not','i do not think','i don’t think','rather not'],r:[
      ['No problem at all. Would another option work better for you?','完全没问题，换个方案会不会更合适？'],
      ['I understand. Let us think of a different way together.','我理解，我们一起想个别的办法。']
    ]},
    {id:'problem',k:['not working','broken','wrong','missing','lost','issue','problem','allergic','no hot water','too noisy','stuck','delay'],r:[
      ["Oh no, I am sorry to hear that. Let me check it for you right away.",'哎呀，抱歉让你遇到这个，我马上帮你看看。'],
      ['Thanks for letting me know — that is not what we want. What would help most right now?','谢谢你告诉我，这确实不该发生。现在最需要我做什么？']
    ]},
    {id:'price',k:['how much','price','cost','expensive','discount','on sale','bill'],r:[
      ['It is {num} dollars. Would you like me to check whether there is a discount?','是 {num} 美元，要我帮你看看有没有优惠吗？'],
      ['Let me check the price for you — I will make sure it is clear before you decide.','我帮你确认一下价格，弄清楚了你再决定。']
    ]},
    {id:'time',k:['what time','when ','how long','at seven','at three','at nine','pm','am','deadline','tomorrow','friday','monday','move it to','three pm'],r:[
      ['How about {time}? Does that work for you?','{time} 怎么样，你方便吗？'],
      ['Let me note down {time} so we both remember it.','我把 {time} 记下来，这样我们都不会忘。']
    ]},
    {id:'where',k:['where ','how do i get','direction','nearest','map','lost','gate','station'],r:[
      ['Let me point you in the right direction. Are you heading there on foot or by taxi?','我给你指个方向，你是走过去还是打车？'],
      ['I can show you on the map. Just tell me where you are standing right now.','我可以在地图上指给你，告诉我你现在在哪儿就好。']
    ]},
    {id:'booking',k:['reservation','book ','booking','check in','check-in','check out','check-out','room','table for'],r:[
      ['Sure — I have got {thing} noted down. May I have your name, please?','好的，{thing} 我记下了，请问怎么称呼您？'],
      ['Let me check that for you. Is {thing} the only detail you need today?','我帮你查一下，今天还需要别的吗，比如 {thing} 之外的安排？']
    ]},
    {id:'request',k:['i would like','i’d like','i want','can i have','could i have','could i get','please give','i need','bring me'],r:[
      ['Of course — {thing}, right? I will take care of it for you.','没问题，是 {thing} 对吧？我帮你安排。'],
      ['Sure thing! Let me get {thing} ready for you.','好呀，我这就帮你准备 {thing}。']
    ]},
    {id:'status',k:['not finished','still working','one more day','waiting','has not','haven’t','not ready','later','postpone','reschedule'],r:[
      ['Thanks for the honest update. Let us pick a time that works for both of us.','谢谢你如实同步，我们挑个双方都方便的时间。'],
      ['I see — no rush at all. Just let me know when you are ready.','明白，不着急，你好了告诉我一声就行。']
    ]},
    {id:'followup',k:['send','attach','email','update','keep you posted','get back to','confirm','check'],r:[
      ['Perfect, I will keep an eye out for it. Thanks for staying on top of it.','太好了，我留意着，谢谢你跟进。'],
      ['Sounds good. Once I have it, I will get back to you right away.','好的，我一拿到就马上回你。']
    ]},
    {id:'reason',k:['because','since ','due to','the reason','that is why','that’s why'],r:[
      ['That makes sense — thanks for explaining. I appreciate you telling me.','有道理，谢谢你解释，跟我说清楚真好。'],
      ['I understand now. Good to know the reason behind it.','我现在明白了，知道原因就好办多了。']
    ]},
    {id:'smalltalk',k:['weekend','weather','holiday','trip','travel','like to','favorite','favourite','recommend','how was','what do you do','family','food','coffee'],r:[
      ['That sounds lovely! Tell me a little more about it — I am curious.','听起来不错！多说一点呗，我挺好奇的。'],
      ['Nice! I would love to hear more. What was the best part?','真好！我还想听，最棒的是哪一部分？']
    ]},
    {id:'question',k:['what ','why ','how ','which ','can you','could you','do you','does ','is it','are there','shall we'],r:[
      ['Good question! Let me think for a second... here is what I would say.','好问题！我想一下……我觉得是这样。'],
      ['I am glad you asked. Let us figure that out together, step by step.','很高兴你问这个，我们一步一步一起理清楚。']
    ]},
    {id:'fallback',k:[],r:[
      ['I see! Tell me a bit more about that — I am really listening.','懂了！再多说一点吧，我在认真听～'],
      ['Got it. That is interesting — what happened next?','收到，挺有意思的，然后呢？'],
      ['Thanks for sharing that. How did it go?','谢谢你告诉我，后来怎么样了？']
    ]}
  ],
  freeTopics: [
    {open:['How has your day been so far?','今天过得怎么样？'],seed:['It was busy but good.','挺忙，不过还不错。']},
    {open:['What do you usually do on weekends?','周末一般做些什么？'],seed:['I like coffee and a slow morning.','我喜欢喝咖啡，慢慢过一个早上。']},
    {open:['Are you planning any trips soon?','最近有旅行计划吗？'],seed:['Yes, I want to go somewhere new.','有，想去个没去过的地方。']},
    {open:['What kind of food do you enjoy most?','最喜欢吃什么？'],seed:['I love noodles and anything warm.','我爱面条，还有热乎乎的东西。']},
    {open:['How is work going this week?','这周工作怎么样？'],seed:['A bit busy, but I am getting used to it.','有点忙，不过慢慢习惯了。']},
    {open:['If you could go anywhere tomorrow, where would you go?','如果明天能去任何地方，你想去哪？'],seed:['Somewhere by the sea.','想去海边。']},
    {open:['What is one small thing that made you smile today?','今天有什么小事让你开心？'],seed:['A nice message from a friend.','朋友发来的一条暖心消息。']},
    {open:['Do you prefer mornings or evenings?','你更喜欢早上还是晚上？'],seed:['Evenings, because I can slow down.','晚上，因为可以慢下来。']}  ]
};

window.KAIKOU.sceneFocus = {
  s01:{en:'check-in',zh:'入住手续'}, s02:{en:'coffee order',zh:'点单'},
  s03:{en:'check-in and baggage',zh:'值机托运'}, s04:{en:'your order',zh:'点餐'},
  s05:{en:'finding the station',zh:'问路'}, s06:{en:'the ride to your hotel',zh:'打车'},
  s07:{en:'check-out and the bill',zh:'退房结账'}, s08:{en:'trying this on',zh:'试穿'},
  s09:{en:'tax refund and receipt',zh:'退税开票'}, s10:{en:'your flight change',zh:'改签'},
  s11:{en:'your missing bag',zh:'行李查找'}, s12:{en:'the medicine you need',zh:'买药'},
  s13:{en:'your documents',zh:'证件求助'}, s14:{en:'your tickets',zh:'购票入场'},
  s15:{en:'our chat',zh:'闲聊'}, s16:{en:'the project update',zh:'进度同步'},
  s17:{en:'scheduling the meeting',zh:'约会议时间'}, s18:{en:'the email',zh:'邮件确认'},
  s19:{en:'the short meeting',zh:'短会'}, s20:{en:'the meeting points',zh:'会议要点'},
  s21:{en:'asking for a hand',zh:'请求帮忙'}, s22:{en:'the delay explanation',zh:'延期说明'},
  s23:{en:'your point of view',zh:'表达意见'}, s24:{en:'the task split',zh:'任务分工'},
  s25:{en:'this call',zh:'客户电话'}, s26:{en:'your introduction',zh:'自我介绍'},
  s27:{en:'the time zone plan',zh:'跨时区约时间'}, s28:{en:'the release note',zh:'版本发布'},
  s29:{en:'the wrap-up',zh:'复盘致谢'}, s30:{en:'the alternative plan',zh:'协商方案'}
};

window.KAIKOU.requestRules = [
  /* 酒店入住 / 退房 */
  {id:'late_checkout',scenes:['s07'],
   k:['late check-out','late checkout','check out late','checkout late','check out later','checkout later','late check out','stay until','stay till','extend my check-out','keep the room until','check out at','checkout at','check out by','checkout by'],
   maxHour:14,defaultTime:'two pm',
   yes:'Yes, of course — late check-out until {time} is available at no extra charge. Shall I note that down for your room?',
   yesZh:'可以哦，延迟退房到 {time} 免费，我帮您在房间上记下来好吗？',
   no:'I am afraid late check-out until {time} is not available — our latest is two pm. I can store your luggage for you, or arrange a half-day rate.',
   noZh:'不好意思，延迟到 {time} 不行哦，我们最晚只能到下午两点。可以帮您免费寄存行李，或按半天房费续用房间。'},
  {id:'luggage_store',scenes:['s07'],
   k:['keep my luggage','store my luggage','leave my bags','luggage storage','hold my bags','keep our bags','how long can you keep'],
   yes:'Yes, certainly — we can keep your luggage at the front desk until three pm.',
   yesZh:'当然可以，我们可以帮您在前台免费寄存行李到下午三点。'},
  {id:'wifi',scenes:['s01','s07'],
   k:['wifi','wi-fi','internet password','password for the wifi'],
   yes:'Yes, the Wi-Fi is free. The password is Sakura2026.',
   yesZh:'有的，Wi-Fi 免费，密码是 Sakura2026。'},
  {id:'breakfast',scenes:['s01'],
   k:['breakfast','morning meal','where is breakfast','is breakfast included'],
   yes:'Yes, breakfast is included and served from seven to ten on the second floor.',
   yesZh:'含早餐，早上 7 点到 10 点在二楼用餐。'},
  {id:'early_checkin',scenes:['s01'],
   k:['early check-in','early check in','check in early','arrive early','before three'],
   yes:'Early check-in depends on room availability. I can request it for you, and if the room is ready there is no extra charge.',
   yesZh:'提前入住要看房态，我可以帮您申请，有空房就不额外收费。'},
  {id:'room_change',scenes:['s01'],
   k:['change room','another room','different room','quieter room','non-smoking room'],
   yes:'Let me check — we do have a quieter room on a higher floor available. Would you like to move there?',
   yesZh:'我帮您看一下，高楼层有一间更安静的空房，要换过去吗？'},

  /* 咖啡 / 餐饮 */
  {id:'coffee_options',scenes:['s02'],allowNo:true,askOnly:true,
   k:['hot or iced','iced','sugar','milk','size','large','small'],
   yes:'We have both hot and iced, in regular or large. Milk and sugar are free, so we can make it exactly how you like.',
   yesZh:'冷热都有，中杯大杯都可以，奶和糖免费，可以按您的喜好调。'},
  {id:'coffee_price',scenes:['s02'],
   k:['how much','price','cost'],
   yes:'A latte is four dollars fifty.',
   yesZh:'一杯拿铁是 4.5 美元。'},
  {id:'menu_recommend',scenes:['s04'],
   k:['the menu','recommend','spicy','vegetarian','what is good'],
   yes:'Here is the menu. I recommend the fish — it is fresh and not spicy at all.',
   yesZh:'菜单给您。我推荐鱼，很新鲜，一点都不辣。'},
  {id:'bill_pay',scenes:['s04','s08'],
   k:['bill','check please','pay the bill','how much','price'],
   yes:'Of course — here is your bill. Total is forty-two dollars.',
   yesZh:'好的，这是账单，一共 42 美元。'},
  {id:'pay_card',scenes:['s02','s04','s06','s08','s14'],
   k:['pay by card','by card','credit card','card payment','take card'],
   yes:'Yes, of course — we accept card payments.',
   yesZh:'可以哦，我们支持刷卡。'},
  {id:'cash_only',scenes:['s06'],
   k:['cash','how much is it','meter'],
   yes:'The meter is on — it is thirty dollars. You can pay by card or in cash.',
   yesZh:'打表了，一共 30 美元，刷卡或现金都可以。'},

  /* 机场 / 交通 / 问路 */
  {id:'baggage_allowance',scenes:['s03'],
   k:['baggage allowance','how many bags','suitcase','weight limit','check in a bag'],
   yes:'One checked bag up to twenty-three kilos is included, plus one carry-on.',
   yesZh:'免费托运一件 23 公斤以内行李，另可带一件随身行李。'},
  {id:'gate_boarding',scenes:['s03','s10'],
   k:['which gate','gate','boarding time','when does boarding','what gate'],
   yes:'Boarding starts at nine twenty and the gate is B twelve.',
   yesZh:'9:20 开始登机，登机口 B12。'},
  {id:'seat',scenes:['s03'],
   k:['seat','window','aisle'],
   yes:'Your seat is fourteen A, by the window.',
   yesZh:'您的座位是 14A，靠窗。'},
  {id:'distance_time',scenes:['s05'],
   k:['far from here','how long','minutes on foot','by taxi','how far'],
   yes:'About ten minutes on foot, or five minutes by taxi.',
   yesZh:'走路大约十分钟，打车五分钟。'},
  {id:'rebook',scenes:['s10'],
   k:['rebook','hotel','voucher','compensation','delay'],
   yes:'We can move you to the five thirty flight and provide a hotel voucher if you need to stay overnight.',
   yesZh:'可以改到 5:30 的航班，如需过夜我们提供酒店券。'},

  /* 购物 / 退税 / 行李 / 药店 / 证件 / 景点 */
  {id:'size_fit',scenes:['s08'],
   k:['bigger size','smaller size','try it on','fitting room','size'],
   yes:'Yes, we have bigger sizes in the back. The fitting room is over there.',
   yesZh:'有的，后面有大一号，试衣间在那边。'},
  {id:'shop_price',scenes:['s08'],
   k:['discount','on sale','how much is this'],
   yes:'It is forty dollars, twenty percent off today.',
   yesZh:'这件 40 美元，今天打八折。'},
  {id:'receipt',scenes:['s07','s09'],
   k:['receipt','invoice','fapiao','print the bill','itemised'],
   yes:'Of course — I will print the itemised receipt for you right away.',
   yesZh:'没问题，我马上帮您打印明细收据。'},
  {id:'tax_form',scenes:['s09'],
   k:['tax refund','form','where do i go','next'],
   yes:'Yes, here is your form and receipt. Take them to the counter on your left.',
   yesZh:'有的，这是退税单和收据，拿到左边柜台办理。'},
  {id:'bag_deliver',scenes:['s11'],
   k:['deliver','hotel','how long','keep me posted','compensation','what should i do'],
   yes:'We will deliver your bag to your hotel tonight and message you as soon as we find it.',
   yesZh:'今晚把行李送到您酒店，一找到就通知您。'},
  {id:'medicine_safe',scenes:['s12'],
   k:['allergic','safe','dose','how many','every six hours'],
   yes:'Yes, it is safe — take one every six hours with water.',
   yesZh:'安全，每六小时吃一片，配水服用。'},
  {id:'passport_lost',scenes:['s13'],
   k:['copy','photo','form','how long','embassy','what should i do'],
   yes:'A photo on your phone is enough to start. We will fill out the form together and contact your embassy.',
   yesZh:'手机照片就可以先办，我们一起填表并联系使馆。'},
  {id:'ticket_price',scenes:['s14'],
   k:['how much','price','student','entrance'],
   yes:'Twenty dollars each, and students pay fifteen. The entrance is straight ahead.',
   yesZh:'每张 20 美元，学生 15 美元，入口直走。'},

  /* 工作场景：明确结论 */
  {id:'confirm_yes',scenes:['s16','s17','s18','s19','s20','s22','s24','s27','s28','s29','s30'],
   k:['could you confirm','confirm the time','can you confirm','is that okay','works for me'],
   yes:'Yes, I can confirm that — let me send you the details right away.',
   yesZh:'可以确认，我马上把细节发给您。'},
  {id:'deadline',scenes:['s16','s22','s24','s28'],
   k:['deadline','by friday','by tuesday','when can you send','one more day'],
   yes:'We can deliver it by Friday afternoon at the latest.',
   yesZh:'最晚周五下午可以交付。'},
  {id:'meeting_time',scenes:['s17','s20','s27'],
   k:['what time','when works','how about','three thirty','four thirty','time zone'],
   yes:'Thursday afternoon at three thirty works for both of us.',
   yesZh:'周四下午三点半我们双方都方便。'},
  {id:'help_yes',scenes:['s21','s23','s30'],
   k:['could you help','can you take a look','what do you suggest','another option'],
   yes:'Yes, of course — send it over and I will take a look today.',
   yesZh:'当然可以，发过来我今天看。'},
  {id:'repeat_question',scenes:['s25'],
   k:['say that again','delivery time','when can you deliver'],
   yes:'Of course — I am calling about the delivery time. When can you deliver the report?',
   yesZh:'当然，我是问交付时间。报告什么时候能交付？'},
  {id:'interest_answer',scenes:['s26'],
   k:['why are you interested','about yourself','responsible for'],
   yes:'I admire your focus on craft, and this role fits my experience very well.',
   yesZh:'我很认可你们对品质的追求，这个岗位也很契合我的经验。'}
];

window.KAIKOU.listens = [
  {id:'l01',level:'A1',title:'A morning at the cafe',
   en:['I get up at seven every morning.','I make a cup of coffee and sit by the window.','The street is quiet before eight.','I read a few pages and listen to the city wake up.','It is a small moment, but it makes the day feel calm.'],
   zh:'我每天早上七点起床，泡一杯咖啡坐在窗边。八点前街道很安静，我读几页书，听这座城市慢慢醒来。这是很小的一刻，却让一天变得从容。',
   words:['get up','make a cup of coffee','feel calm']},
  {id:'l02',level:'A1',title:'Checking in',
   en:['I arrive at the hotel at six in the evening.','The receptionist asks if I have a reservation.','I give her my name and my passport.','She tells me my room is on the twelfth floor.','Breakfast starts at seven and ends at ten.'],
   zh:'我傍晚六点到酒店，前台问我有没有预订。我给她姓名和护照，她告诉我房间在十二楼，早餐七点开始、十点结束。',
   words:['have a reservation','twelfth floor','from seven to ten']},
  {id:'l03',level:'A1',title:'A short walk',
   en:['After dinner I take a short walk.','I go straight for two blocks and turn left.','There is a small park near the corner.','I sit on a bench and watch the lights come on.','It is only fifteen minutes, but I feel much better.'],
   zh:'晚饭后我散一小会儿步，直走两个街区再左转，拐角有个小公园。我坐在长椅上看灯亮起来，只有十五分钟，却舒服多了。',
   words:['take a short walk','turn left','feel much better']},
  {id:'l04',level:'A1',title:'At the supermarket',
   en:['I need a few things for the week.','I pick up milk, bread, and some fruit.','The cashier asks if I need a bag.','I say yes and pay by card.','Then I walk home with two light bags.'],
   zh:'我要买这周用的几样东西：牛奶、面包和水果。收银员问要不要袋子，我说要，然后刷卡付款，提着两个轻袋子走回家。',
   words:['pick up','pay by card','a few things']},
  {id:'l05',level:'A2',title:'A delayed flight',
   en:['The board says my flight has been delayed by an hour.','I go to the desk and ask about rebooking.','The agent is calm and checks the next available flight.','She gives me a new boarding pass and tells me the gate.','Delays are annoying, but asking early always helps.'],
   zh:'屏幕显示航班延误一小时，我到柜台问改签。地勤很平静地查了下一班，给我新登机口和登机牌。延误很烦，但早点问总会有帮助。',
   words:['has been delayed','ask about rebooking','boarding pass']},
  {id:'l06',level:'A2',title:'Ordering dinner',
   en:['The waiter brings the menu and gives me a minute.','I ask what is popular and whether the fish is spicy.','He recommends the fish and says it is not spicy at all.','I order it with a glass of water.','When the bill comes, I ask to pay by card.'],
   zh:'服务员递来菜单让我先看一会儿，我问什么受欢迎、鱼辣不辣。他推荐鱼，说一点都不辣，我点了鱼和一杯水。结账时我问能不能刷卡。',
   words:['what is popular','not spicy at all','the bill']},
  {id:'l07',level:'A2',title:'Asking for directions',
   en:['I stop outside the station and ask a passerby for help.','She tells me to go straight and turn left at the corner.','I ask how long it takes on foot.','She says about ten minutes, or five by taxi.','I thank her and follow the street signs.'],
   zh:'我在车站外拦住一位路人问路，她让我直走、在拐角左转。我问步行要多久，她说大约十分钟、打车五分钟。我道了谢，顺着路牌走。',
   words:['ask for help','on foot','follow the signs']},
  {id:'l08',level:'A2',title:'A busy Monday',
   en:['Monday starts with a short team meeting.','We go through the plan and agree on the next step.','After that I write a few emails and check the files.','One task needs one more day, so I tell the team early.','Being honest about time is easier than rushing at the end.'],
   zh:'周一以简短的团队会开始，我们过了一遍计划、定好下一步。之后我写几封邮件、核对文件。有一项要晚一天，我提前告诉了团队。如实说明时间，比最后赶工轻松得多。',
   words:['agree on the next step','needs one more day','being honest']},
  {id:'l09',level:'A2',title:'Writing a polite email',
   en:['A good email is short, clear, and kind.','Start with a simple greeting and say why you are writing.','Put the main request in the first two lines.','If something is late, explain the reason and give a new time.','End with a warm line so the other person feels respected.'],
   zh:'一封好邮件要短、清楚、有礼貌：先用简单问候说明来意，把主要请求放在前两行；如果延期，说明原因并给出新时间；最后加一句温和的话，让对方感到被尊重。',
   words:['say why you are writing','give a new time','feel respected']},
  {id:'l10',level:'B1',title:'When plans change',
   en:['We planned to launch everything on Monday.','But the testing team needed one more day to check the login flow.','Instead of rushing, we suggested launching in two phases.','The client asked a few questions, and we answered them one by one.','In the end, everyone agreed that a calm plan was better than a fast one.'],
   zh:'我们原计划周一全部上线，但测试团队需要多一天检查登录流程。我们没有硬赶，而是建议分两期发布。客户问了几个问题，我们逐一回答。最后大家都认同：稳妥的方案比赶进度更好。',
   words:['instead of rushing','launch in two phases','in the end']},
  {id:'l11',level:'B1',title:'A trip by train',
   en:['I arrive at the station twenty minutes early.','My seat is by the window, and the train leaves on time.','Outside, the city slowly turns into fields and small towns.','I put on my headphones and listen to a short conversation again.','By the time we reach the coast, a few sentences finally feel natural.'],
   zh:'我提前二十分钟到车站，座位靠窗，列车准点出发。窗外城市慢慢变成田野和小镇，我戴上耳机把一段短对话又听了一遍。到海边时，有几句话终于变得顺口了。',
   words:['on time','turn into','feel natural']},
  {id:'l12',level:'B1',title:'One month of practice',
   en:['A month ago, even a simple greeting felt difficult.','I knew many words, but they stayed silent when I needed them.','Now I spend fifteen minutes every day listening and speaking with AI.','I still make mistakes, and I still ask for slower sentences.','But I can order a coffee, check into a hotel, and explain a delay — and that is real progress.'],
   zh:'一个月前，连一句简单问候都觉得难。我认识不少单词，真要用时却说不出来。现在我每天花十五分钟听、和 AI 说。我依然会错，也仍会请对方慢一点，但我已经能点咖啡、办入住、解释延期——这就是实实在在的进步。',
   words:['felt difficult','spend fifteen minutes','real progress']}
];

window.KAIKOU.articleLevels = [
  {lv:'L1',name:'入门 · 一般现在时',goal:'短句、熟悉日常场景，先听懂一整段在说什么'},
  {lv:'L2',name:'基础 · 一般过去时',goal:'加入 and / but / so / then，听懂一件事的经过'},
  {lv:'L3',name:'进阶 · 连接词与从句',goal:'because / when / although / since，听懂原因和转折'},
  {lv:'L4',name:'流畅 · 连续语篇',goal:'观点＋例子＋总结，接近真实工作与旅行中的长段表达'}
];
window.KAIKOU.articles = [
  {id:'a01',lv:'L1',words:55,title:'My Morning',
   en:'I wake up at seven every morning. First, I open the window and listen to the street for a minute. Then I make a cup of coffee and sit at my small desk. I read three pages of a book before I check my phone. This quiet start helps me feel ready for the day.',
   zh:'我每天早上七点醒来。先打开窗户，听一会儿街上的声音，然后泡一杯咖啡，坐在小书桌前。看三页书之后才拿手机。这个安静的开始，让我觉得自己已经准备好迎接这一天。',
   key:['wake up','make a cup of coffee','feel ready for the day']},
  {id:'a02',lv:'L1',words:53,title:'The Little Hotel',
   en:'Our hotel is on a quiet street near the station. The front desk is open all night, and the staff always smile when I come back. My room is small, but the bed is soft and the window faces a garden. In the morning, I can smell fresh bread from the bakery downstairs.',
   zh:'我们住的酒店在车站旁一条安静的街上。前台整夜有人，我回来时工作人员总会笑着打招呼。房间不大，但床很软，窗户对着一个小花园。早上能闻到楼下面包店刚烤好的面包香。',
   key:['on a quiet street','face a garden','all night']},
  {id:'a03',lv:'L1',words:50,title:'Coffee by the Window',
   en:'I like cafes with big windows. I order a warm latte and sit near the glass. Outside, people walk slowly with shopping bags, and a dog sleeps beside a door. I do not need to say anything. For twenty minutes, I just watch the city and let my mind rest.',
   zh:'我喜欢有大窗户的咖啡馆。点一杯温热的拿铁，坐在玻璃旁边。外面的人提着购物袋慢慢走，一只狗趴在门边睡觉。我什么也不用说，就静静看二十分钟街景，让脑子歇一歇。',
   key:['order a latte','sit near the glass','let my mind rest']},
  {id:'a04',lv:'L1',words:47,title:'After Dinner',
   en:'After dinner, I take a short walk around the block. The air is cooler now, and the lights are on in every shop. I pass a small park where an old man feeds the birds. I get home in fifteen minutes, feeling calm and a little tired.',
   zh:'晚饭后，我绕着街区散一小会儿步。空气凉了下来，每家店都亮着灯。经过一个小公园，有位老人正在喂鸟。十五分钟后回到家，心里很平静，也有一点困。',
   key:['take a short walk','around the block','feeling calm']},

  {id:'a05',lv:'L2',words:70,title:'My First Day in a New City',
   en:'Last spring, I arrived in a new city by train. I did not know a single person there, and my phone had no internet. At the station, I asked a woman for directions in very simple English. She smiled, wrote the hotel name on a piece of paper, and pointed to the bus stop. I still remember that small kindness. It made a strange place feel a little like home.',
   zh:'去年春天，我坐火车来到一座陌生的城市。那里一个人也不认识，手机还没网。在车站，我用很简单的英语向一位女士问路。她笑了笑，把酒店名字写在纸上，指了指公交站。我到现在还记得这份小小的善意，它让一个陌生的地方有了点家的感觉。',
   key:['arrive by train','ask for directions','a piece of paper']},
  {id:'a06',lv:'L2',words:68,title:'A Mistake at the Cafe',
   en:'Yesterday I went to a cafe near my office. I wanted a latte without sugar, but I was nervous and said only "latte, please." When the cup came, it was very sweet. For a moment I felt embarrassed, so I took a breath and went back to the counter. I said, "Sorry, could I have one without sugar?" The barista just laughed kindly and made a new one.',
   zh:'昨天我去了办公室附近的咖啡馆。我想要不加糖的拿铁，可一紧张只说了「一杯拿铁」。端上来特别甜，我有点不好意思，于是深吸一口气回到柜台说：「抱歉，能换一杯不加糖的吗？」咖啡师很和气地笑了笑，重做了一杯。',
   key:['without sugar','take a breath','go back to the counter']},
  {id:'a07',lv:'L2',words:75,title:'The Day My Flight Was Delayed',
   en:'My flight was supposed to leave at nine, but the board suddenly turned red. Everyone looked up, and a few people sighed. I walked to the information desk and asked what had happened. The staff told us the plane would be two hours late, and she gave us a voucher for lunch. I used the time to send two emails and read a short story. In the end, the delay did not ruin my day.',
   zh:'我的航班本该九点起飞，屏幕却突然变红。大家都抬起头，几个人叹了口气。我走到问询台问发生了什么，工作人员说飞机晚点两小时，还给了午餐券。我用这段时间发了两封邮件、读了一篇短故事。到头来，延误并没有毁掉这一天。',
   key:['be supposed to','two hours late','in the end']},
  {id:'a08',lv:'L2',words:67,title:'A Letter to a Friend',
   en:'Dear May, I am writing to tell you about my week. On Monday I started a new project at work, and on Wednesday I had my first meeting in English. I made a few mistakes, but nobody laughed. On Friday I went to a small restaurant with my colleague and tried a new dish. I will tell you more when we meet next month. Take care, Lin.',
   zh:'亲爱的 May：写这封信跟你说说我这一周。周一我开始了新项目，周三第一次用英语开会，犯了几个错，但没人笑我。周五和同事去一家小餐厅尝了道新菜。下个月见面再慢慢讲。保重，Lin。',
   key:['I am writing to tell you','make a few mistakes','take care']},

  {id:'a09',lv:'L3',words:98,title:'How I Learned to Ask for Help',
   en:'For a long time, I believed that asking for help was a sign of weakness. When I did not understand a sentence at work, I usually nodded and stayed silent. One afternoon, a colleague noticed my confusion and said, "You can ask me to repeat it, you know." That simple sentence changed something for me. Since then, I have learned to say "Could you say that again, please?" without feeling ashamed. I have also discovered that people are usually happy to slow down. Asking clearly is not a weakness; it is a skill that makes every conversation easier.',
   zh:'很长一段时间里，我以为开口求助是软弱的表现。工作里没听懂一句话，我常常点点头就沉默了。一个下午，同事看出了我的茫然，说：「你其实可以让我再说一遍的。」这句很简单的话改变了我。从那以后，我学会了坦然地说「能再说一遍吗」，也发现人们通常很愿意放慢语速。问得清楚不是弱点，而是让每次对话都更轻松的本领。',
   key:['a sign of weakness','since then','without feeling ashamed']},
  {id:'a10',lv:'L3',words:82,title:'A Meeting That Changed My Plan',
   en:'Last Thursday, we were preparing to launch a new feature. Everything had been tested, and the team felt confident. However, during the final review, one engineer pointed out a problem with the login page. Although we were only one day away from the deadline, we decided to postpone the launch by two days. At first, I was worried that the client would be angry. Instead, she thanked us for being honest and said she preferred a clean release to a rushed one.',
   zh:'上周四，我们正准备上线一个新功能，所有内容都测过了，团队很有信心。然而在最后复核时，一位工程师指出登录页有个问题。虽然离截止只剩一天，我们还是决定推迟两天。起初我担心客户会不高兴，没想到她反而感谢我们如实说明，说宁可稳妥发布，也不愿仓促上线。',
   key:['point out a problem','postpone the launch','a clean release']},
  {id:'a11',lv:'L3',words:94,title:'The Art of a Polite Email',
   en:'A good email does more than deliver information; it makes the next step easy for the reader. When I write to someone I do not know well, I start with a short greeting and one clear sentence about why I am writing. If I need something, I put the request near the top, not at the end. When there is a delay, I explain the reason briefly and offer a new time. I also try to close with a warm line, because a little courtesy can turn a cold message into a real conversation.',
   zh:'一封好邮件不只是传递信息，它还会让收件人很容易知道下一步该做什么。给不太熟的人写信时，我先用简短问候和一句话说明来意；有请求就放在前面而不是末尾；如果延期，就简要说明原因并给出新时间。最后再加一句温和的话，因为一点礼貌，能把冰冷的消息变成真正的对话。',
   key:['deliver information','put the request near the top','a warm line']},
  {id:'a12',lv:'L3',words:79,title:'Why I Keep a Word Notebook',
   en:'I used to collect English words like postcards: I saved them, admired them, and never used them. Then I started a small notebook with only the phrases I had actually needed in a real moment. Each entry has one Chinese line, one English sentence, and the date I first got stuck. Every Sunday I read a few pages aloud. Because each phrase is tied to a real situation, I remember it much more easily than a long vocabulary list.',
   zh:'以前我收集英语单词就像集明信片：存下来、看看，却从不用。后来我换了一本小本子，只记真实场合里真正用得上的表达。每条写一句中文、一句英文，再记下第一次卡住的日期。每周日朗读几页。因为每个短语都连着真实场景，比背一长串单词表好记多了。',
   key:['used to','get stuck','be tied to a real situation']},

  {id:'a13',lv:'L4',words:124,title:'Living Between Two Languages',
   en:'There is a strange moment in learning a language when you no longer translate every word, but you are not yet completely at ease. I remember sitting in a hotel lobby one evening, trying to explain that my luggage had not arrived. A year earlier, I would have searched my mind for a single perfect sentence. That night, I simply said what had happened in three short sentences, using the words I had practiced. The receptionist understood me immediately, and we even joked about the delay. That was the moment I realized that fluency is not about speaking without mistakes. It is about being able to keep going when a sentence comes out imperfectly, and trusting that the other person will still understand you.',
   zh:'学语言有个奇妙的阶段：你不再逐字翻译，却还没完全自在。记得有个傍晚，我坐在酒店大堂，想说明行李没到。一年前，我一定会在脑子里拼命找一句完美的话。那天晚上，我只是用练过的词，三句短短的话把事情说清了。前台立刻听懂，我们还一起开了个关于延误的玩笑。就在那一刻我明白：流利不是一句不错，而是句子说得不够漂亮时仍能继续说下去，并且相信对方听得懂。',
   key:['no longer translate','keep going','at ease']},
  {id:'a14',lv:'L4',words:116,title:'When Plans Fail, We Adapt',
   en:'Almost every trip teaches me the same lesson: plans are useful, but flexibility is essential. Last month, the train I had booked was cancelled just before departure. Instead of waiting for hours at the platform, I asked at the ticket office whether a bus was going to the same town. There was one leaving in twenty minutes. I bought a seat, texted my hotel, and arrived before dinner. Looking back, I could have complained about the delay, but that would not have moved me any closer to my destination. Learning English has given me the same habit in conversation: when a word escapes me, I find another way to say it and keep the conversation moving.',
   zh:'几乎每次旅行都教我同一件事：计划有用，但随机应变更重要。上个月，我订的火车临发车前取消了。我没有在站台干等几个小时，而是去售票处问有没有去同一座小镇的大巴，正好二十分钟后有一班。我买了票、给酒店发了消息，晚饭前就到了。回头看，抱怨当然可以，却不会让我离目的地更近一步。学英语也给了我同样的习惯：想不起一个词时，换一种说法，让对话继续往前走。',
   key:['flexibility is essential','instead of waiting','keep the conversation moving']},
  {id:'a15',lv:'L4',words:103,title:'Small Habits That Make Speaking Easier',
   en:'Many adults give up on English because they imagine fluency as a huge mountain to climb. In reality, progress usually comes from small, repeatable actions. Fifteen minutes a day is enough to listen to one short conversation, repeat three useful phrases, and use one of them in a real exchange. The key is to speak before you feel ready. Mistakes are not evidence that you are failing; they are the raw material of improvement. I have kept a simple rule for myself: never end a practice session without saying something out loud. Months later, those small sentences have quietly turned into real conversations.',
   zh:'很多成年人放弃英语，是因为把流利想象成一座要翻越的大山。其实进步往往来自小而可重复的动作：每天十五分钟，听一段短对话、跟读三个实用短语，再把其中一个用进真实交流。关键是别等「准备好了」才开口。错误不是失败的证据，而是进步的原料。我给自己定了一条简单的规矩：每次练习结束前，一定要出声说点什么。几个月后，那些小小的话句，竟悄悄变成了真正的对话。',
   key:['repeatable actions','before you feel ready','out loud']},
  {id:'a16',lv:'L4',words:122,title:'One Year of Fifteen Minutes',
   en:'A year ago, I could read English slowly, but I almost never spoke it. I was afraid of sounding childish, and I worried that every mistake would be judged. So I made a promise that was small enough to keep: fifteen minutes every day, no matter how busy I was. Some days I only listened. Some days I repeated the same sentence ten times before it felt natural. Gradually, I began to order food, check into hotels, and explain a delay at work without switching to Chinese. I still make mistakes, and I still ask people to speak more slowly. But I now know that confidence does not arrive before practice; it grows out of it, one ordinary day at a time.',
   zh:'一年前，我能慢慢读英文，却几乎从不开口。怕听起来像小孩，也怕每个错都被评判。于是我给自己定了一个小到一定能坚持的约定：再忙，每天也练十五分钟。有些天只听，有些天把同一句话重复十遍才觉得顺口。慢慢地，我能点餐、办酒店入住、在工作里解释延期，而不用切回中文。我依然会错，也仍会请对方慢一点。但我现在明白了：自信不是练习之前就到来的，它是在一个又一个平常日子里，从练习里长出来的。',
   key:['small enough to keep','switch to Chinese','grow out of it']}
];
