# Questions for the chapter application form

Use these questions when you make the Google Form for students who want to
start a SparkED chapter. They ask only for what we need to review an
application and set up an intro call.

## Before you start

- Make the form at [forms.google.com](https://forms.google.com).
- Suggested title: **Apply to start a SparkED chapter**
- Suggested description: *Thank you for your interest in starting a SparkED
  chapter. We are just starting to offer chapters. This form takes a few
  minutes. We will reply by email.*
- Do not add other questions that ask for personal details. Do not ask for
  phone numbers, home addresses, birthdays, or photos, from the student or
  from the adult supervisor.

## The questions

| # | Question | Type | Required? |
| --- | --- | --- | --- |
| 1 | Your name | Short answer | Yes |
| 2 | Your email | Short answer (turn on "Response validation", then pick "Text" and "Email address") | Yes |
| 3 | Your grade | Multiple choice: 9, 10, 11, 12 | Yes |
| 4 | Your school | Short answer | Yes |
| 5 | Your city and state | Short answer | Yes |
| 6 | Names of your co-founders | Paragraph. Add this help text: "Write the names of the other students on your team. If you do not have a team yet, write 'none yet'." | Yes |
| 7 | Where would you teach? | Paragraph. Help text: "Name the place and what kind of place it is, for example a Chinese school, library, community center, or after-school program." | Yes |
| 8 | Name and role of the adult who would supervise at that place | Short answer. Help text: "For example, 'Ms. Lee, principal of the weekend school.' Please do not include phone numbers or home addresses." | Yes |
| 9 | Why do you want to start a chapter? | Paragraph | Yes |
| 10 | Do you have any teaching or tutoring experience? | Paragraph. Help text: "It is fine if you have none. We help you prepare." | No |
| 11 | When do you hope to start? | Short answer. Help text: "For example, 'Spring 2027' or 'next September'." | Yes |
| 12 | If you are under 18, a parent or guardian knows you are applying. | Checkboxes, with one box. Use the same sentence as the box label. | Yes |

Question 12 works for everyone. Students who are 18 or older can check the
box too, because the sentence only applies to students under 18.

## Settings to check

- **Settings, then Responses, then "Collect email addresses":** leave this
  set to "Do not collect", because question 2 already asks for the email.
- **Settings, then Responses, then "Limit to 1 response":** leave this off.
  It makes applicants sign in to Google, which some students cannot do on a
  school account.
- **Responses tab, then the green Sheets icon:** this saves every
  application to a Google Sheet, so you and your co-founders can review them
  together.

## Connect the form to the website

1. In the form, click **Send**, then the link icon, then **Shorten URL**, and
   copy the link. It looks like `https://forms.gle/abc123`.
2. Open `config/site.ts` and paste it between the quotes:

   ```ts
   chapterApplicationUrl: "https://forms.gle/abc123",
   ```

3. On the chapters page, the **Apply to start a chapter** button now opens
   the form in a new tab. Run `npm run check`. The chapter form reminder
   should be gone.
