# Xuan-Bach Le — academic website

Jekyll site hosted on GitHub Pages. The shared layout and `css/academic.css` style the homepage, Students, Services, and Contact pages. The site self-hosts Source Sans 3 for body text and Source Serif 4 for headings (including Vietnamese glyphs, with system-font fallbacks) and uses native HTML disclosures; no frontend build step is required.

## Publications

The homepage defaults to **Selected publications**, grouped by descending year with one **2025 and earlier** group. Set the numeric `year` to the conference edition year, or the publication year for a journal article or thesis; the proceedings imprint year in BibTeX may differ. Empty year groups are hidden when filtering. In `_data/publications.yml`, set `selection_rank` to `"A"`, `"A*"`, or `"Q1"` only when supported by the venue metadata. Entries without a qualifying value stay in **All**. Keep the actual track (including Findings or NIER) in the venue name; do not assign the main conference rank automatically to workshops, exhibitions, or artifact papers.

`_includes/publications.html` applies selection at build time, so nonselected entries do not flash on load. `assets/js/publications.js` combines the All checkbox with the research-area filter. Visible publications are numbered in descending order across year groups (newest first, largest number first), with numbering recalculated for Selected/All and research-area filters. Every new visit defaults to Selected; EN/VI is remembered independently. Publication details use native disclosures and work without JavaScript.

Build with an installed Jekyll 3.9 environment using `jekyll build`. Check both languages, mobile layout, Selected/All, topic filters, and publication links after changes.

## Original theme

# Researcher

### [Demo Website](http://ankitsultana.com/researcher)

A clean, single column, monospace resume template built for jekyll

### Installation

Simply fork the repository and edit away.

#### Installation via remote themes

* Just setting `remote_theme: ankitsultana/researcher@gem` in `_config.yml` should work. Although in that case, I am not sure how
you would build your site locally for testing. If you know how, open up an issue and let me know.
* For more info, [refer this](https://blog.github.com/2017-11-29-use-any-theme-with-github-pages/).

### Customization

* You can edit the `.md` (markdown) files as you see fit. You can also add some other markdown file, say `foo.md` in the root directory of the repository. It will then be accessible like so `{{ url of your website }}/foo`.

* You can of course remove `contact.md` if you don't want it

* To set the heading, edit the `title` variable in `_config.yml`

* To edit the `links` mentioned on the navigation bar, you can edit `_config.yml`. For example:

```
nav:
 - name: "About"
   link: "/researcher/"
 - name: "Resume"
   link: "resume.pdf"
 - name: "Contact"
   link: "contact"
```

* You can change the accent (color of hyperlinks) by editing the `accent` variable in `_sass/vars.scss`

* You can setup google analytics, by setting `tracking_id` in `_config.yml`

* To add a profile picture, make sure to give the image tag the class `profile-picture`. In other words,do it like so:

```html
<img class="profile-picture" src="sherlock.jpg">
```

* You can remove/customize the footer as you like by setting the
appropriate variables in `_config.yml`

* (New in v1.2.0) You can add institute logo at the top, by setting `ins_logo` in `_config.yml`. If you want
to adjust the logo's size, try setting `max-height` in `#ins-logo` in file `./_sass/_style.scss` to the desired
value

![Institute Logo Image Sample](https://github.com/ankitsultana/assets/raw/master/ins-logo-sample.png)

**Note:** Customizing the accent color might cause merge conflicts if you later try to merge from `bk2dcradle/researcher` to fetch updates/patches etc. (applicable only if you have forked).

### License

[GNU GPL v3](https://github.com/bk2dcradle/researcher/blob/gh-pages/LICENSE)
