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

## Name idea

If you want a Chinese name for the organization someday, 星火 ("spark")
fits well, for example 星火科学. Set it in `config/site.ts` under `name.zh`.
