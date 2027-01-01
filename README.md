# Puolikarkea Turkulainen

Recipe site for Dad. He writes in a form. The site updates itself.

## Set it up once

1. Create a free GitHub account. Make a new **public** repository. Name the main branch `main`.
2. Upload everything in this folder to it. Include the hidden items `.pages.yml`, `.gitignore` and `.github`. On a Mac, press Cmd+Shift+. to see them.
3. In the repository, open Settings > Pages. Under Source, choose **GitHub Actions**.
4. Open the Actions tab. Choose "Julkaise sivusto" and run it. Your site gets a github.io address.
5. In Settings > Pages, type `puolikarkeaturkulainen.fi` under Custom domain. Then sign in to Zoner (zoner.fi) and open the DNS settings of the domain (nimipalvelu / DNS-tietueet). Set these records:

   | Type | Name | Value |
   |---|---|---|
   | A | @ (or empty) | 185.199.108.153 |
   | A | @ (or empty) | 185.199.109.153 |
   | A | @ (or empty) | 185.199.110.153 |
   | A | @ (or empty) | 185.199.111.153 |
   | CNAME | www | unnileino.github.io |

   Remove old A, AAAA and CNAME records for the same two names. Do not touch MX or TXT records (email uses them). Compare the values with GitHub's own guide before saving. Wait until GitHub shows the domain as checked. Then tick Enforce HTTPS and run "Julkaise sivusto" once more.
6. Go to https://app.pagescms.org and sign in with GitHub. Open this repository.
7. Open Collaborators and invite Dad by email.

## Dad's steps (isälle)

1. Avaa sähköpostiin tullut linkki. Kirjaudu samalla sähköpostiosoitteella.
2. Valitse Reseptit ja sitten Uusi resepti.
3. Täytä kentät. Kirjoita yksi ainesosa tai vaihe riville.
4. Tallenna. Resepti näkyy sivuilla yleensä muutaman minuutin päästä.

Väliotsikko: kirjoita rivin loppuun kaksoispiste, esimerkiksi `Tarjoiluun:`

## Good to know

- Three recipes are samples: silakat, hernekeitto and pannukakku. Delete them when Dad has his own. The "malliresepti" label also goes away if a recipe is edited and saved in the form.
- Photos must be JPG, PNG or WebP. They are resized automatically. A recipe without a photo gets a drawing.
- To change categories, edit the list in `.pages.yml`. Colours are at the top of `src/tyyli/tyyli.css`.
- To see the site on your own computer: install Node 22, then run `npm install` and `npm start`.
