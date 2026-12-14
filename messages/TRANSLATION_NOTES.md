# Chinese translation notes

I wrote the Chinese text in simple, everyday Simplified Chinese for parents.
The lines below are the ones I was less sure about. Please ask a
Chinese-speaking parent or teacher to read them before launch.

Rules followed everywhere:

- "Free body diagram" is always **受力图**.
- No long dashes, and none of the banned words listed in the README.
  Classes are described as 活动, 挑战, 演示, 模拟, or 搭建.
- A space goes between Chinese text and English names, as in "Bruce 负责".

## Lines to double-check

| Where | English | Chinese | Why I am unsure |
| --- | --- | --- | --- |
| `config/site.ts` tagline | Science, taught by students who love it. | 热爱科学的学生，带孩子发现科学的乐趣。 | Not word for word. A direct translation sounded stiff, so this one means "students who love science, helping kids discover the fun of science." |
| `config/site.ts` hometown | Edison, NJ | 新泽西州爱迪生市 | Edison is a township. Many local families just say 爱迪生 or write "Edison". |
| `data/course.ts` location | Edison High School | Edison High School（爱迪生高中） | I kept the English name because that is what parents will see on signs. Check what families usually call it. |
| `data/team.ts` school | Junior | 11年级 | I used the US grade number. Families from China may think of it as 高二. |
| everywhere | build challenge | 搭建挑战 | Could also be 动手挑战 ("hands-on challenge"). |
| everywhere | recap | 课程回顾 | Could also be 课后小结 ("after-class summary"). |
| `about.intro`, `footer.program` | student-led program | 学生主导的项目 | Used until SparkED is a registered nonprofit. After that, it changes back to 非营利组织 (nonprofit). The footer line reads 新泽西州爱迪生市的一个学生主导的项目。 |
| `about.why` | Kids see what is possible | 孩子看到了榜样 | Uses 大哥哥大姐姐 ("big brothers and sisters") for teen teachers. Natural for parents, but it is a little informal. |
| `data/course.ts` | craft sticks | 冰棒棍 | Also called 雪糕棍. |
| `data/course.ts` | foil boat | 锡纸船 | Most families say 锡纸 for kitchen foil, even though it is really 铝箔 (aluminum foil). |
| `data/course.ts` | pom-pom | 小绒球 | Also called 毛球. |
| `data/course.ts` | modeling clay | 彩泥 | Also called 橡皮泥. |
| `data/course.ts` | Particle Dance | 粒子舞 | A literal name for the activity. It may need a few words of explanation in class. |
| recap "Forces and bridges" | compression | 压力 | Kids' textbooks often say 压力. The more exact physics word is 压缩力. |
| `getInvolved.volunteers*` | you | 你 | Uses 你 (casual) because it speaks to teenagers. Text for parents uses 您 (polite). |
| `contact.adultsOnlyText` | Kids, ask a parent to contact us | 小朋友有问题的话，可以请家长帮忙联系我们。 | Make sure it reads kindly, not like a warning. |

## New lines (December 2026)

Every Chinese line added in the December 2026 update is listed here, so a
Chinese-speaking parent can check them all in one place.

| Where | English | Chinese | Note |
| --- | --- | --- | --- |
| `recaps.latestTitle` | Latest recap | 最新回顾 | |
| `recaps.earlierTitle` | Earlier recaps | 往期回顾 | 往期 is common for "past issues". 以前的回顾 is plainer if you prefer. |
| `meta.getInvolvedDescription` | Sign up your child, invite us to teach at your school, join as a teen teaching assistant, or apply to start a chapter. | 为孩子报名、邀请我们去您的学校上课、作为青少年助教加入我们，或者申请创办分部。 | |
| `meta.chaptersTitle` | Start a chapter | 创办分部 | |
| `meta.chaptersDescription` | High school students can apply to start a {name} chapter and teach free science classes for kids ages {min} to {max} in their own community. | 高中生可以申请创办{name}分部，在自己的社区为{min}至{max}岁的孩子免费上科学课。 | |
| `nav.chapters` | Start a chapter | 创办分部 | Your wording. 分部 is used for "chapter" everywhere. |
| `home.chapterTitle` | Start {name} in your community | 在你的社区创办{name}分部 | |
| `home.chapterText` | We are just starting to offer chapters. High school students can apply to teach free science classes for kids where they live, using our lesson plans. | 我们刚开始开放分部申请。高中生可以申请使用我们的教案，在自己住的地方为孩子们免费上科学课。 | |
| `home.chapterButton` | Learn about chapters | 了解分部 | |
| `getInvolved.chapterTab` | Start a chapter | 创办分部 | |
| `getInvolved.chapterEyebrow` | For high school students in other places | 其他地方的高中生 | Means "high school students in other places". |
| `getInvolved.chapterTitle` | Start a chapter in your community | 在你的社区创办分部 | |
| `getInvolved.chapterText` | We are just starting to offer chapters. If you are a high school student and want to teach free science classes for kids where you live, you can apply to start a {name} chapter. We share our lesson plans and help you get started. | 我们刚开始开放分部申请。如果你是高中生，想在自己住的地方为孩子们免费上科学课，可以申请创办{name}分部。我们会分享我们的教案，并帮助你们开始。 | Uses 你 (casual), because it speaks to teenagers, like the volunteer section. |
| `getInvolved.chapterListTitle` | What you need | 你需要 | |
| `getInvolved.chapterList[0]` | A team of high school students, ideally 2 or more | 一个高中生团队，最好有2人或以上 | |
| `getInvolved.chapterList[1]` | A place to teach, like a library or community center | 一个上课的地方，例如图书馆或社区中心 | |
| `getInvolved.chapterList[2]` | An adult at that place who agrees to supervise | 那个地方有一位成人同意负责监督 | |
| `getInvolved.chapterButton` | Learn about chapters | 了解分部 | |
| `chapters.title` | Start a {name} chapter | 创办{name}分部 | |
| `chapters.intro` | We are just starting to offer chapters. If you are a high school student, you can apply to bring free {name} science classes to kids in your own community. | 我们刚开始开放分部申请。如果你是高中生，可以申请把{name}的免费科学课带给你所在社区的孩子。 | The whole chapters page uses 你 / 你们 (casual), because it speaks to high school students. |
| `chapters.whatTitle` | What a chapter is | 什么是分部 | |
| `chapters.whatText` | A {name} chapter is a group of high school students who teach free, hands-on science classes for kids ages {min} to {max} in their own community. Chapters use {name}'s lesson plans, so you do not have to plan a whole course on your own. | {name}分部是一群高中生，在自己的社区为{min}至{max}岁的孩子免费上动手的科学课。分部使用{name}的教案，所以你们不需要自己设计整套课程。 | 动手的科学课 is a literal "hands-on science classes". 动手实践 sounds more formal. |
| `chapters.whatNew` | We are just starting to offer chapters, so you would be one of the first. | 我们刚开始开放分部申请，所以你们会是最早的分部之一。 | |
| `chapters.whoTitle` | Who can start one | 谁可以申请 | |
| `chapters.whoIntro` | You can apply if all of these are true: | 以下条件都符合，就可以申请： | |
| `chapters.whoList[0]` | You are a high school student. A team of 2 or more is best. | 你是高中生。最好是2人或以上的团队。 | |
| `chapters.whoList[1]` | You have a place to teach, like a Chinese school, library, community center, or after-school program. | 你们有上课的地方，例如中文学校、图书馆、社区中心或课后项目。 | |
| `chapters.whoList[2]` | An adult at that place agrees to supervise your classes. | 那个地方有一位成人同意负责监督你们的课。 | |
| `chapters.provideTitle` | What {name} provides | {name}提供什么 | |
| `chapters.provideIntro` | You do not have to start from nothing. Every chapter gets: | 你们不需要从零开始。每个分部都会得到： | |
| `chapters.provideList[0]` | Our lesson plans and slides | 我们的教案和课件 | 课件 is the usual word for teaching slides. |
| `chapters.provideList[1]` | Activity guides for each class | 每节课的活动指南 | |
| `chapters.provideList[2]` | A materials list | 一份材料清单 | |
| `chapters.provideList[3]` | Translation notes for teaching in English and Chinese | 中英文翻译说明，方便用两种语言上课 | Means "translation notes, so you can teach in two languages". |
| `chapters.provideList[4]` | An intro call with us to help you get started | 和我们进行一次介绍通话，帮助你们开始 | 通话 covers both a phone call and a video call. |
| `chapters.provideList[5]` | Permission to use the {name} name and logo for your chapter | 允许你们的分部使用{name}的名字和标志 | |
| `chapters.askTitle` | What we ask of chapters | 我们对分部的要求 | |
| `chapters.askList[0]` | Teach for at least one semester. | 至少教一个学期。 | |
| `chapters.askList[1]` | Follow our photo and privacy rules: no full names or identifiable photos of kids without parent permission. | 遵守我们的照片和隐私规定：没有家长同意，不能发布孩子的全名或能认出孩子的照片。 | 能认出孩子的照片 means "photos where a child can be recognized". |
| `chapters.askList[2]` | Send us a short recap after each class. | 每次上完课后，给我们发一篇简短的课程回顾。 | |
| `chapters.stepsTitle` | How it works | 申请流程 | |
| `chapters.steps[0]` | Apply using our short online form. | 填写我们简短的网上申请表。 | |
| `chapters.steps[1]` | Have an intro call with us. | 和我们进行一次介绍通话。 | |
| `chapters.steps[2]` | Get our materials and plan your first class. | 拿到我们的教学材料，准备你们的第一节课。 | |
| `chapters.steps[3]` | Teach your first class. | 上你们的第一节课。 | |
| `chapters.faqTitle` | Questions | 常见问题 | |
| `chapters.faq[0].question` | Does it cost anything? | 需要付费吗？ | |
| `chapters.faq[0].answer` | No. It is free to apply, and we share our lesson plans and guides for free. | 不需要。申请是免费的，我们的教案和指南也免费分享。 | |
| `chapters.faq[1].question` | Do I need teaching experience? | 需要有教学经验吗？ | |
| `chapters.faq[1].answer` | No. We help you prepare before your first class. | 不需要。在你们上第一节课之前，我们会帮你们做好准备。 | |
| `chapters.faq[2].question` | Can middle school students apply? | 初中生可以申请吗？ | 初中 in China is grades 7 to 9. US middle school is usually grades 6 to 8. Close enough for this question. |
| `chapters.faq[2].answer` | Middle school students cannot lead a chapter. They can help as assistants, with a high school student leading the chapter. | 初中生不能负责带领分部，但可以在高中生的带领下担任助教。 | |
| `chapters.faq[3].question` | How long does it take to hear back? | 申请后多久会收到回复？ | |
| `chapters.faq[3].answer` | We reply to every application within one week. | 每一份申请，我们都会在一周内回复。 | Means "we reply to every application within one week". |
| `chapters.applyTitle` | Ready to apply? | 准备好申请了吗？ | |
| `chapters.applyText` | Fill out our application form, and we will reply by email. | 填写我们的申请表，我们会通过电子邮件回复你。 | |
| `chapters.applyUnder18` | If you are under 18, tell a parent or guardian before you apply. | 如果你未满18岁，申请前请先告诉家长或监护人。 | |
| `chapters.applyButton` | Apply to start a chapter | 申请创办分部 | |
| `chapters.applyNewTab` | (opens in a new tab) | （在新标签页中打开） | Read aloud by screen readers only. It is not shown on the page. |
| `chapters.applyNotOpen` | Not open yet | 暂未开放 | |
| `chapters.applyNotReady` | Our application form is not open yet. To ask about starting a chapter, email us at {email}. | 我们的申请表还没有开放。想了解如何创办分部，请发邮件到 {email}。 | |
| `chapters.applyQuestions` | Have a question first? Email us at {email}. | 想先问问题？请发邮件到 {email}。 | |

## Name idea

If you want a Chinese name for the organization someday, 星火 ("spark")
fits well, for example 星火科学. Set it in `config/site.ts` under `name.zh`.

## Redesign lines (December 2026)

Every Chinese line that is new or reworded in the redesign. Other headlines
kept their words and only gained *asterisks* around a key word.

| Where | English | Chinese | Note |
| --- | --- | --- | --- |
| `home.ctaPrimary` | Join a class | 报名上课 | Button. Goes to the sign-up steps for parents. |
| `home.ctaSecondary` | See our classes | 查看课程 | |
| `home.missionLink` | Read our story | 阅读我们的故事 | |
| `home.teaserEyebrow` | Our next project | 我们的下一个项目 | |
| `home.inviteLabel` | For schools and groups | 学校和团体 | |
| `home.chapterLabel` | For high school students | 高中生 | Small label above a headline, so it is only a noun. |
| `about.label` | About {name} | 关于{name} | |
| `about.title` | Taught by high school students | 由高中生来教课 | Page headline. Means "classes taught by high school students". |
| `classes.label` | Classes | 课程 | |
| `classes.title` | A year of science | 一整年的科学课 | |
| `recaps.label` | After each class | 每次课后 | |
| `getInvolved.label` | For families, schools, and students | 家长、学校和学生 | |
| `chapters.label` | For high school students | 高中生 | Same small label as on the home page. |
| `contact.label` | For parents and adults | 家长和成人 | |
| `contact.title` | Get in touch | 联系我们 | The Chinese words did not change. Only the English did. |
| `photos.comingSoon` | Photo coming soon | 照片即将添加 | Shown in an empty photo frame until you add a real photo. |
| `data/photos.ts` caption | Sunday science in Edison, NJ | 爱迪生市的周日科学课 | Small label on top of the big home page photo. |
| `home.sundayTitle` | Spend Sundays with science | 周日一起学科学 | Means "learn science together on Sundays". |
| `home.subjectsTitle` | What kids explore | 孩子们会学什么 | Means "what kids will learn". |
| `about.missionLead` | We help kids discover that science is fun. | 我们帮助孩子发现科学的乐趣。 | Same words as before. The mission is now two lines: a headline and a sentence. |
| `about.missionText` | We do this through free weekly classes taught by high school students who love science. | 我们的做法是：由热爱科学的高中生，每周免费为孩子们上课。 | Same words as before. |
| `data/impact.ts` badge | 50 minutes of science every Sunday | 50分钟 每个周日的科学课 | White badge on the big photo, in two lines. |
| `data/impact.ts` card 1 | {min} to {max}, Ages | {min}至{max}岁，孩子的年龄 | Each card has a big word and a small line under it. |
| `data/impact.ts` card 2 | Sundays, Every week | 每周日，每个星期都有课 | |
| `data/impact.ts` card 3 | 100% free, No cost to families | 100%免费，家长不需要付任何费用 | Means "parents do not need to pay anything". |
| `data/impact.ts` card 4 | Student led, Taught by high schoolers | 学生主导，由高中生授课 | |
| `data/photos.ts` founders | Photo of Bruce He, Photo of Pranav Kumar | Bruce He的照片, Pranav Kumar的照片 | Read aloud by screen readers once you add the photos. |
