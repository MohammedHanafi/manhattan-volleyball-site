# Setting up the shared database (about 30 minutes, once)

The league app keeps everything online in a free Firebase project, so the table, fixtures and
registered players are the same on every phone. You do this once. Schools then only need the link
and their access code.

You need: a Google account, a computer, and the files in this folder.

## 1. Create the project
1. Go to https://console.firebase.google.com and sign in with your Google account.
2. Click **Create a project**. Name it `manhattan-volleyball`. Turn Google Analytics off. Create.

## 2. Create the database
1. In the left menu open **Build > Firestore Database** and click **Create database**.
2. Choose a location close to Ghana. Pick the nearest one on the list (a European one is usually fine). **This cannot be changed later.**
3. Choose **Production mode** and finish.

## 3. Turn on sign-in and add yourself as organiser
1. Open **Build > Authentication** and click **Get started**.
2. Under **Sign-in method** choose **Email/Password** and switch on the first toggle (not "Email link"). Save.
3. Open the **Users** tab and click **Add user**. Use your own email address and a strong password you will not forget.
   This is the organiser account. Write the email down exactly.

## 4. Put the rules in place
1. Open `firestore.rules` from this folder in Notepad.
2. Find `organiser@example.com` (it appears once) and replace it with your organiser email, in small letters.
3. In the console open **Firestore Database > Rules**, delete what is there, paste the whole file in and click **Publish**.

These rules are what make the registration lock real: the server checks its own clock, so a school cannot register a player after the closing time even with a wrong phone clock.

## 5. Connect the app
1. Open **Project settings** (the gear next to "Project Overview") and scroll to **Your apps**.
2. Click the web icon `</>`, name the app `league`, and register it. Skip hosting.
3. Firebase shows a block of settings (apiKey, authDomain, projectId and so on). Copy each value.
4. Open `firebase-config.js` in Notepad, replace each `PASTE-...` with the matching value, and set `ORGANISER_EMAIL` to the same email you used in step 3. Save.
5. If you host on GitHub Pages: in Firebase go to **Authentication > Settings > Authorized domains**, click **Add domain** and add `YOUR-USERNAME.github.io`.
6. Upload `firebase-config.js` to GitHub again (it replaces the old one). For the APK, upload it to the APK repository and the build runs again.

## 6. Check the rules (5 minutes, worth doing)
In **Firestore Database > Rules** click **Rules Playground** and try:
- **get** `/databases/(default)/documents/teams/anything`, not signed in: should be **Allowed**.
- **get** `/databases/(default)/documents/playerPrivate/anything`, not signed in: should be **Denied**.
- **create** `/databases/(default)/documents/players/test`, not signed in: should be **Denied**.
If any of these is wrong, do not use the app yet. Send me a screenshot.

## 7. First run
1. Open the site, tap **Register**, then **Organiser sign-in**, and sign in.
2. **Admin > League**: set the league details and the **registration opens and closes** times. Save.
3. **Admin > Schools**: add each team (a school with both girls and boys has one team in each division). Tap **Create access code**, then **Show** and **Copy message**, and send each school its own message on WhatsApp.
4. **Admin > Fixtures**: generate the season (it creates every week as a hidden draft), set the dates, then publish the first week.

## Every week
- **Admin > Fixtures**: publish the next week when it is ready. Schools only see published weeks.
- **Fixtures** tab: tap **Enter result** on a match. The table updates for everyone straight away.

## What schools see and can do
- Everyone with the link: table, published fixtures, teams, and each team's players with name, class and photo.
- A school signed in with its code: can also register, edit and remove players **for its own team only**, and only while registration is open. It also sees its own players' dates of birth.
- Date of birth and the consent tick are private: only that school and you can read them.
- If a code is shared by mistake, make a **New code** for that school. The old one stops working.

## Costs and limits
The free Firebase plan has daily limits on reads and writes. A league of this size is far below them, but check the current limits on Firebase's pricing page. If you ever add a billing card, set a budget alert first.

## Things to know
- Player photos are public to anyone who opens that team. This was your choice. Parents should agree first; the form asks for it.
- The registration countdown on a phone uses that phone's clock; the lock itself uses the server's clock. If a phone's clock is wrong, a school may see "open" while the server says "closed". It then gets a clear message.
- Writes made with no signal are kept on the phone and uploaded later, but the closing time still applies when they arrive.
