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
      ],natural:['Yes, I have a reservation under Lin.','Could you check in for me, please?','Thank you, that is all for now.']},
    {id:'s02',cat:'旅行',place:'咖啡店点单',who:'咖啡师 Mia',icon:'☕',unlock:'点一杯咖啡',
      turns:[
        ['Hi there! What can I get for you today?','嗨！今天想喝点什么？','Could I have a latte, please?','请给我一杯拿铁。'],
        ['Got it. Hot or iced? Any milk or sugar?','好的，热的还是冰的？加奶或糖吗？','Iced, with a little milk, no sugar, please.','冰的，加一点奶，不加糖，谢谢。'],
        ['Here you go! Enjoy your coffee.','给您！祝您喝得开心。','Thank you so much!','非常感谢！']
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
        ['Our fish is very popular. What do you recommend?','我们的鱼很受欢迎。您想点什么？','What do you recommend? Is this spicy?','有什么推荐？这个辣吗？'],
        ['Not spicy at all. Everything will be ready soon.','一点都不辣，马上就好。','It is delicious. Could we have the bill, please?','很好吃，可以结账吗？']
      ],natural:['Could I have the menu, please?','What do you recommend?','Could we have the bill, please?']},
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
        ['Of course. Here we are.','当然，到了。','How much is it? Can I pay by card?','多少钱？可以刷卡吗？']
      ],natural:['Please take me to this address.','How long does it take?','Can I pay by card?']},
    {id:'s07',cat:'旅行',place:'酒店退房',who:'前台 Luna',icon:'♡',unlock:'独立办退房与账单核对',
      turns:[
        ['Good morning! Are you checking out today?','早上好！今天退房吗？','Yes, I am. Could I have the bill, please?','是的，可以给我账单吗？'],
        ['Here it is. Would you like to keep your luggage for a few hours?','这是账单，需要帮您寄存几小时行李吗？','Yes, please. What time is check-out?','好的，麻烦了。几点前退房？'],
        ['No problem at all. Have a safe trip!','没问题，祝您一路平安！','Thank you for your help.','谢谢你的帮助。']
      ],natural:['Yes, I am. Could I have the bill, please?','Could you keep my luggage for a few hours?','Thank you for your help.']},
    {id:'s08',cat:'旅行',place:'购物试穿',who:'店员 Chloe',icon:'♧',unlock:'购物与退税',
      turns:[
        ['Hello! Are you looking for anything in particular?','您好！在找什么特别的东西吗？',"I'm just looking, thank you.",'我只是看看，谢谢。'],
        ['This jacket is on sale today. Would you like to try it on?','这件外套今天打折，要试穿吗？','Yes, please. Do you have a bigger size?','好的，有大一号的吗？'],
        ['Here you go. It looks great on you!','给您，穿起来很好看！','How much is this? Can I pay by card?','多少钱？可以刷卡吗？']
      ],natural:["I'm just looking, thank you.",'Do you have a bigger size?','Can I pay by card?']},
    {id:'s09',cat:'旅行',place:'退税与开票',who:'柜台 Ben',icon:'◇',unlock:'购物与退税',
      turns:[
        ['Do you need a tax refund form?','需要退税单吗？','Yes, please. Could I get a receipt as well?','是的，也请给我一张小票。'],
        ['Sure. May I see your passport?','好的，可以看一下护照吗？','Here is my passport. Where do I go next?','这是我的护照，接下来去哪？'],
        ['Just go to the counter on your left.','去左边柜台就好。','Thank you so much!','非常感谢！']
      ],natural:['Yes, please. Could I get a receipt as well?','Here is my passport.','Where do I go next?']},
    {id:'s10',cat:'旅行',place:'航班延误改签',who:'地勤 Nina',icon:'✈',unlock:'处理突发改签',
      turns:[
        ['I am sorry, your flight has been delayed.','抱歉，您的航班延误了。','My flight has been delayed. Could you help me rebook?','我的航班延误了，能帮我改签吗？'],
        ['We can move you to the five thirty flight.','可以帮您改到五点半的航班。','That works for me. Which gate should I go to?','可以，我该去哪个登机口？'],
        ['Gate C eight. Sorry for the inconvenience.','C8 登机口，给您带来不便很抱歉。','Thank you for your help.','谢谢你的帮助。']
      ],natural:['My flight has been delayed.','Could you help me rebook?','That works for me.']},
    {id:'s11',cat:'旅行',place:'行李丢失',who:'行李服务台 Ray',icon:'◈',unlock:'处理突发改签',
      turns:[
        ['How can I help you?','有什么可以帮您？','My luggage is missing. It did not arrive.','我的行李不见了，没有到。'],
        ['I am sorry. Could you show me your baggage tag?','很抱歉，可以给我看行李牌吗？','Here it is. What should I do now?','给您，我现在该怎么办？'],
        ['We will deliver it to your hotel tonight.','今晚我们会送到您的酒店。','Thank you. Please keep me posted.','谢谢，有消息请通知我。']
      ],natural:['My luggage is missing.','Here it is. What should I do now?','Please keep me posted.']},
    {id:'s12',cat:'旅行',place:'药店买药',who:'药剂师 Anna',icon:'✚',unlock:'处理突发改签',
      turns:[
        ['Hello, what can I do for you?','您好，需要什么？',"I don't feel very well. I have a headache.",'我有点不舒服，头疼。'],
        ['Do you have any allergies?','您有过敏史吗？','I am allergic to nuts. Is this safe for me?','我对坚果过敏，这个我能吃吗？'],
        ['Yes, it is safe. Take one every six hours.','可以，每六小时吃一片。','Thank you for your help.','谢谢你的帮助。']
      ],natural:["I don't feel very well.",'I am allergic to nuts. Is this safe for me?','Thank you for your help.']},
    {id:'s13',cat:'旅行',place:'证件遗失求助',who:'工作人员 Olivia',icon:'♡',unlock:'处理突发改签',
      turns:[
        ['Excuse me, I need some help.','打扰一下，我需要帮忙。','I have lost my passport. What should I do?','我护照丢了，该怎么办？'],
        ['Do you have a copy or a photo of it?','有复印件或照片吗？','Yes, I have a photo on my phone.','有，我手机里有照片。'],
        ['Let us fill out the form together. We will help you.','我们一起填表，会帮您处理。','Thank you for your patience.','谢谢你的耐心。']
      ],natural:['Excuse me, I need some help.','I have lost my passport.','Thank you for your patience.']},
    {id:'s14',cat:'旅行',place:'景点购票入场',who:'售票员 Max',icon:'✿',unlock:'问路与打车',
      turns:[
        ['Two tickets, please. How much is it?','两张票，多少钱？','It is twenty dollars each. Are you a student?','每张 20 美元，您是学生吗？'],
        ['No, I am not. Can I pay by card?','不是，可以刷卡吗？','Of course. Here are your tickets.','当然，这是您的票。'],
        ['Thank you. Where is the entrance?','谢谢，入口在哪？','Just straight ahead. Enjoy your visit!','直走就到，祝您参观愉快！']
      ],natural:['Two tickets, please.','Can I pay by card?','Where is the entrance?']},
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
      ],natural:["I've finished the first draft.",'We need one more day for the final check.','I will keep you posted.']},
    {id:'s17',cat:'工作',place:'约会议时间',who:'同事 Tom',icon:'◷',unlock:'发一条英文消息',
      turns:[
        ['Hi! Are you free for a quick sync this week?','嗨！这周有空快速同步一下吗？','Yes, I am. When works for you?','有空，你什么时候方便？'],
        ['How about Thursday afternoon at three?','周四下午三点怎么样？','Let us meet at three thirty. That works for me.','三点半吧，我这边可以。'],
        ['Great, I will send the invite.','好，我发会议邀请。','Could you confirm the time? Thanks!','能确认一下时间吗？谢谢！']
      ],natural:['When works for you?','Let us meet at three thirty.','Could you confirm the time?']},
    {id:'s18',cat:'工作',place:'邮件往来确认',who:'客户 Anna',icon:'✉',unlock:'写清楚一封邮件',
      turns:[
        ['Hi, I have attached the plan for your review.','嗨，附件是方案请您审阅。','Thanks! I will read it this afternoon.','谢谢！我下午看一下。'],
        ['Just following up on my last email. Did you have a chance to review it?','跟进一下上一封邮件，您看了吗？','Yes, it looks good. Could we schedule a short call?','看了，挺好的，能约个简短电话吗？'],
        ['Of course. Friday afternoon works for me.','当然，周五下午我可以。','I will send it across by Friday afternoon. Thank you!','我周五下午前发给您，谢谢！']
      ],natural:['I have attached the plan for your review.','Just following up on my last email.','Could we schedule a short call?']},
    {id:'s19',cat:'工作',place:'主持 5 分钟短会',who:'团队 Alex / Maya',icon:'◈',unlock:'主持 5 分钟短会',
      turns:[
        ['Shall we get started? Today we will cover three items.','我们可以开始了吗？今天讲三件事。',"Here's where we are right now on the launch plan.",'目前上线方案的进展是这样。'],
        ['Is anything blocking the team?','团队有卡住的地方吗？','No major blockers. We need one more day for testing.','没有大阻碍，测试还需要一天。'],
        ["Great. Let's agree on the next step and wrap up.",'好，我们定下下一步就结束。',"Thanks everyone, that's a wrap.",'谢谢大家，今天就到这里。']
      ],natural:['Shall we get started?',"Here's where we are right now.",'Thanks everyone, that is a wrap.']},
    {id:'s20',cat:'工作',place:'听懂会议要点',who:'经理 David',icon:'◷',unlock:'听懂会议要点',
      turns:[
        ['We are moving the review to Thursday and need your slides by Tuesday.','评审改到周四，周二前需要你的幻灯片。','Sorry, could you repeat the last part?','抱歉，最后一部分能重复吗？'],
        ['Slides by Tuesday, review on Thursday.','周二交幻灯片，周四评审。','That works for me. Could you confirm the time?','我这边可以，能确认一下时间吗？'],
        ['Thursday at three thirty.','周四三点半。','Thank you, I will send it by Tuesday.','谢谢，我周二前发过去。']
      ],natural:['Sorry, could you repeat the last part?','That works for me.','I will send it by Tuesday.']},
    {id:'s21',cat:'工作',place:'请求同事帮忙',who:'同事 Jack',icon:'♥',unlock:'请求同事帮忙',
      turns:[
        ['Hey, do you have a minute?','嘿，有空一分钟吗？','Yes, sure. What is it?','有，什么事？'],
        ['Could you take a look when you have a minute?','方便时帮我看一下好吗？','Of course. Send it over and I will check today.','当然，发过来我今天看。'],
        ['Thanks for the quick reply. No rush at all.','谢谢快速回复，完全不急。','Happy to help anytime!','随时乐意帮忙！']
      ],natural:['Do you have a minute?','Could you take a look when you have a minute?','Thanks for the quick reply.']},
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
        ['Hello, may I speak to the project owner?','您好，请问项目负责人方便接电话吗？','This is Lin speaking. How can I help you?','我是林，请问有什么可以帮您？'],
        ['I have a question about the delivery time.','我想问一下交付时间。','Could you say that again, please? We are sending it by Friday.','能再说一遍吗？我们周五前发送。'],
        ['Friday is fine. Thank you.','周五可以，谢谢。','Many thanks for your support. Have a nice day!','非常感谢您的支持，祝您愉快！']
      ],natural:['This is Lin speaking. How can I help you?','Could you say that again, please?','Many thanks for your support.']},
    {id:'s26',cat:'工作',place:'面试自我介绍',who:'面试官 Sarah',icon:'✿',unlock:'15 分钟无脚本对话',
      turns:[
        ['Could you tell me a little about yourself?','能简单介绍一下你自己吗？','Let me introduce myself. I work in product design.','我自我介绍一下，我做产品设计。'],
        ['What are you responsible for now?','你现在负责什么？',"I'm responsible for the launch plan and the design system.",'我负责上线方案和设计体系。'],
        ['Why are you interested in this role?','为什么对这个岗位感兴趣？','I see your point as a team that values craft. Nice working with you.','我很认同贵团队对品质的重视，很期待合作。']
      ],natural:['Let me introduce myself.','I am responsible for the launch plan.','Nice working with you.']},
    {id:'s27',cat:'工作',place:'跨时区约时间',who:'纽约同事 Chris',icon:'◷',unlock:'约跨时区会议',
      turns:[
        ['What time works best for you on Thursday?','周四你几点方便？','Let us meet at three thirty my time. Is that okay?','按我的时间三点半见，可以吗？'],
        ['That is a bit early for me. Could we move it later?','对我有点早，能晚一点吗？','Could we move it to Thursday afternoon? Say four thirty?','改到周四下午四点半可以吗？'],
        ['Four thirty works great. See you then!','四点半很好，到时候见！','That works for me. See you then!','我这边可以，到时候见！']
      ],natural:['What time works best for you?','Could we move it to four thirty?','That works for me. See you then!']},
    {id:'s28',cat:'工作',place:'版本发布说明',who:'团队 Alex',icon:'◇',unlock:'写周报与项目说明',
      turns:[
        ['Are we ready for the release tomorrow?','明天可以发版吗？',"I've finished the first draft of the release note.",'发布说明初稿我写完了。'],
        ['Anything we should watch out for?','有什么要注意的吗？','We tested the login flow. It takes about twenty minutes in total.','我们测了登录流程，全部大约二十分钟。'],
        ['Great, thanks for the update!','好，谢谢同步！','I will keep you posted if anything changes.','有变化我会随时同步。']
      ],natural:["I've finished the first draft.",'We tested the login flow.','I will keep you posted.']},
    {id:'s29',cat:'工作',place:'复盘与致谢',who:'同事 Tom / Emma',icon:'♥',unlock:'写周报与项目说明',
      turns:[
        ['That was a smooth launch. What went well?','这次上线很顺，哪些做得好？','I think the early testing really helped.','我觉得提前测试帮了大忙。'],
        ['What should we do differently next time?','下次有什么可以改进的？','Can we revisit this next week? I have one quick question.','下周再讨论这个好吗？我有一个小问题。'],
        ['Sure. Thanks everyone for the great work!','好，谢谢大家出色的配合！','Many thanks for your support. Happy to help anytime.','非常感谢支持，随时乐意帮忙。']
      ],natural:['I think the early testing really helped.','Can we revisit this next week?','Many thanks for your support.']},
    {id:'s30',cat:'工作',place:'协商替代方案',who:'客户 Anna',icon:'✉',unlock:'主持会议并处理争议',
      turns:[
        ['We would like to add three more features before Friday.','我们希望周五前再加三个功能。','I see your point, but we have limited time.','我理解您的想法，不过时间有限。'],
        ['What would you suggest?','你有什么建议？','Could we try another option? From my point of view, we can launch one first.','能试试别的方案吗？在我看来可以先上一个。'],
        ['That makes sense. Let us agree on the next step.','有道理，我们定下下一步吧。','Sounds good to me. I will send the plan by Friday.','我没问题，周五前发方案给您。']
      ],natural:['I see your point, but we have limited time.','Could we try another option?','Sounds good to me.']}
  ],
  emails: [
    {name:'约会议',draft:'想告诉同事明天下午 3 点开个项目同步会，请他先看一下附件里的方案。',
      tiers:[
        {b:'能懂',cls:'a',note:'简单直接，零基础也写得出来',en:'Hi Tom, we have a meeting tomorrow at three pm. Please check the file.',reply:'Hi! Thanks for the note. I will read the file before the meeting. What time will it end?'},
        {b:'自然',cls:'b',note:'职场里最常见、最顺口的写法',en:'Hi Tom, could we sync on the project tomorrow at three pm? I have attached the plan for your review.',reply:'Hi! That works for me. I will take a look at the plan this afternoon and share my comments.'},
        {b:'地道',cls:'c',note:'更礼貌、更有分寸感',en:'Hi Tom, hope you are well. Would three pm tomorrow work for a quick project sync? I have attached the draft so you can review it ahead of time.',reply:'Hi! Three pm works perfectly. Thanks for sending the draft over — I will review it and come prepared.'}
      ],quick:['Yes, three pm works for me.','Could we make it three thirty?','I will check it before the meeting.']},
    {name:'进度与改期',draft:'想跟客户说这个方案还需要一天确认，周五再发给他，不好意思让他等。',
      tiers:[
        {b:'能懂',cls:'a',note:'先把意思说清楚就很好',en:'Hi Anna, we need one more day. I will send it on Friday. Sorry!',reply:'No problem at all, thanks for letting me know. Talk on Friday!'},
        {b:'自然',cls:'b',note:'道歉得体，不卑不亢',en:'Hi Anna, we need one more day to double-check the plan. I will send it over on Friday. Sorry for the delay!',reply:'Thanks for the update. Friday is fine — just let me know if anything changes.'},
        {b:'地道',cls:'c',note:'显得专业又可靠',en:'Hi Anna, thank you for your patience. We are doing a final check on the plan and will send it across by Friday afternoon. Apologies for the short delay.',reply:'Appreciate the heads-up. Friday afternoon works well, thank you!'}
      ],quick:['Thank you for your patience.','I will send it by Friday.','Sounds good, talk soon.']},
    {name:'感谢与跟进',draft:'想感谢对方昨天的帮助，顺便问下周还有没有需要我配合的地方。',
      tiers:[
        {b:'能懂',cls:'a',note:'三句话就够用',en:'Hi Jack, thank you for your help yesterday. Do you need anything next week?',reply:'You are welcome! I will let you know if I need anything next week.'},
        {b:'自然',cls:'b',note:'温和又得体',en:'Hi Jack, thanks so much for your help yesterday. Let me know if there is anything I can support next week!',reply:'Really appreciate that. I will keep you posted as things move forward.'},
        {b:'地道',cls:'c',note:'适合长期协作的语气',en:'Hi Jack, many thanks for your support yesterday — it really helped move things along. Please feel free to reach out if there is anything I can help with next week.',reply:'That means a lot, thank you! I will certainly keep you in the loop.'}
      ],quick:['You are very welcome!','Happy to help anytime.','Keep me posted, please.']},
    {name:'请求协助',draft:'想请同事今天下班前帮我看一下设计稿，并给一点反馈。',
      tiers:[
        {b:'能懂',cls:'a',note:'礼貌又简洁',en:'Hi Maya, could you check my design today? I need your feedback.',reply:'Sure! I will take a look after lunch and send you my notes.'},
        {b:'自然',cls:'b',note:'给出明确截止时间',en:'Hi Maya, could you take a look at the design when you have a minute? I would love your feedback before end of day.',reply:'Of course, I will review it this afternoon and get back to you.'},
        {b:'地道',cls:'c',note:'体谅对方、不施压',en:'Hi Maya, would you mind reviewing the latest design when you get a chance? Your feedback before end of day would be really helpful — no rush if you are swamped.',reply:'Happy to help! I will squeeze it in this afternoon.'}
      ],quick:['Thank you so much!','No rush at all.','Let me know what you think.']},
    {name:'确认分工',draft:'想跟团队确认：我负责方案初稿，同事负责数据，周三前各自交第一版。',
      tiers:[
        {b:'能懂',cls:'a',note:'把分工说清楚',en:'Hi team, I will write the draft. Emma will do the data. Please send your part by Wednesday.',reply:'Got it! I will send my part by Wednesday afternoon.'},
        {b:'自然',cls:'b',note:'清晰、协作感强',en:'Hi team, quick note on the split: I will own the draft and Emma will take the data. Let us share first versions by Wednesday.',reply:'Sounds good to me. I will have the data ready by Wednesday.'},
        {b:'地道',cls:'c',note:'适合跨时区团队',en:'Hi team, to keep us aligned: I will put together the first draft, while Emma handles the data section. Could we aim to exchange first versions by Wednesday end of day?',reply:'Thanks for laying that out. Wednesday end of day works perfectly.'}
      ],quick:['Sounds good to me.','I will send it by Wednesday.','Thanks for the clear plan.']},
    {name:'出差与行程',draft:'想告诉客户我下周二到东京，周三上午可以去他们办公室拜访。',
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
  ]
};
