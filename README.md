# Course selection survey

Backup of the [Assets High School course selection site](https://sites.google.com/assets-school.org/course-selection) and the script that saves its surveys to a Google Sheet.

**Changing a file here does not change the live site.** GitHub keeps the history. Google Sites and Apps Script run the live copies, so each change also has to be pasted there.

Keep this repository private, because the files contain the sheet and script addresses. Never add student answers.

## What is here

| File | Live page |
| --- | --- |
| pages/home.html | Home |
| pages/math.html | Math |
| pages/science.html | Science |
| pages/socialsci.html | SocialSci |
| pages/worldlanguage.html | WorldLanguage |
| pages/elective.html | Elective |
| pages/selfdirectedstudy.html | SelfDirectedStudy |
| pages/otherinfo.html | OtherInfo |

The script folder holds the 8 files of the CourseSelection Apps Script project. The first backup matches script Version 19.

Not included: the answers in the Google Sheet, the two mentorship Google Forms, and the Google Sites settings.

## Change a page

1. Open the file in the pages folder, click the pencil, make the change and commit it.
2. Copy the whole file.
3. In the Google Sites editor, open the matching page, click the embed and remove it with the bin icon.
4. Click Add embed, choose Embed code, paste the file, then click Next and Insert. The pencil on an existing embed does not save changes, so replace the embed instead.
5. Check the page with Preview, then click Publish. It goes live right away.

## If the site address changes

The old address stops working right away, and the 7 survey links on Home break. Replace the address in all 7 links in pages/home.html, then follow the steps above for Home.

## Change the script

1. Change and commit the file in the script folder.
2. In the Google Sheet, open Extensions > Apps Script, paste the file over the one with the same name and save.
3. Click Deploy > Manage deployments, click the pencil, choose New version and click Deploy. Do not create a new deployment, because its address would be different and the surveys would stop saving.

Keep the script's "SUCCESS" reply as it is. The pages show the green message only when they receive it.

## Go back to an earlier version

Open the file here, click History, pick the version you want and copy it. Then follow the steps above to put it live.
