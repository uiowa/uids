// Iowa Foundations: paragraph styles for InDesign. The values in DATA come from the type tokens in uiowa/uids (src/tokens/semantic/typography.json and src/tokens/primitives/typography.json); UPDATING.md says how to change them.
// Run in InDesign: Window > Utilities > Scripts, then double-click this file (or File > Scripts > Other Script...).
// Sizes are print points (1 px = 0.75 pt). Body sizes: X-Small 9.5 pt, Small 12 pt, Medium 14.25 pt, Large 18 pt, X-Large 27 pt.
// Space after is the gap under each style. On Body, "same" is the gap between two body paragraphs in a row. README.md lists the rules.
// Makes a new document with every style, one folder per Type scale mode, and a specimen page per mode.
// Running it again in a document that already has the styles updates them instead of duplicating them.
#target indesign
(function () {
  var DATA = [
  {group:"X-Small",styles:[
    {n:"X-Small \u00B7 Headline 8\u00D7",role:"Headline 8\u00D7",font:"Special Gothic Condensed",style:"SemiBold",size:76,lead:68.4,track:0,caps:false,hyph:false,after:38,note:""},
    {n:"X-Small \u00B7 Headline 6\u00D7",role:"Headline 6\u00D7",font:"Special Gothic Condensed",style:"SemiBold",size:57,lead:51.3,track:0,caps:false,hyph:false,after:28.5,note:""},
    {n:"X-Small \u00B7 Headline",role:"Headline",font:"Special Gothic Condensed",style:"SemiBold",size:38,lead:38,track:0,caps:false,hyph:false,after:19,note:""},
    {n:"X-Small \u00B7 Eyebrow",role:"Eyebrow",font:"Special Gothic Condensed",style:"SemiBold",size:14.25,lead:17.1,track:0,caps:true,hyph:false,after:14.25,note:""},
    {n:"X-Small \u00B7 Subhead",role:"Subhead",font:"Zilla Slab",style:"SemiBold",size:19,lead:23.75,track:0,caps:false,hyph:false,after:14.25,note:""},
    {n:"X-Small \u00B7 Subhead 2",role:"Subhead 2",font:"Roboto",style:"Regular",size:14.25,lead:18.53,track:0,caps:false,hyph:true,after:14.25,note:""},
    {n:"X-Small \u00B7 Subhead 2 (emphasis)",role:"Subhead 2 (emphasis)",font:"Roboto",style:"Medium",size:14.25,lead:18.53,track:0,caps:false,hyph:true,after:14.25,note:""},
    {n:"X-Small \u00B7 Intro",role:"Intro",font:"Roboto",style:"Regular",size:19,lead:24.7,track:0,caps:false,hyph:true,after:14.25,note:""},
    {n:"X-Small \u00B7 Body",role:"Body",font:"Roboto",style:"Regular",size:9.5,lead:14.25,track:0,caps:false,hyph:true,after:19,same:14.25,note:""},
    {n:"X-Small \u00B7 Small print",role:"Small print",font:"Roboto",style:"Regular",size:7.13,lead:10.69,track:0,caps:false,hyph:true,after:0,note:""}]},
  {group:"Small",styles:[
    {n:"Small \u00B7 Headline 8\u00D7",role:"Headline 8\u00D7",font:"Special Gothic Condensed",style:"SemiBold",size:96,lead:86.4,track:0,caps:false,hyph:false,after:48,note:""},
    {n:"Small \u00B7 Headline 6\u00D7",role:"Headline 6\u00D7",font:"Special Gothic Condensed",style:"SemiBold",size:72,lead:64.8,track:0,caps:false,hyph:false,after:36,note:""},
    {n:"Small \u00B7 Headline",role:"Headline",font:"Special Gothic Condensed",style:"SemiBold",size:48,lead:48,track:0,caps:false,hyph:false,after:24,note:""},
    {n:"Small \u00B7 Eyebrow",role:"Eyebrow",font:"Special Gothic Condensed",style:"SemiBold",size:18,lead:21.6,track:0,caps:true,hyph:false,after:18,note:""},
    {n:"Small \u00B7 Subhead",role:"Subhead",font:"Zilla Slab",style:"SemiBold",size:24,lead:30,track:0,caps:false,hyph:false,after:18,note:""},
    {n:"Small \u00B7 Subhead 2",role:"Subhead 2",font:"Roboto",style:"Regular",size:18,lead:23.4,track:0,caps:false,hyph:true,after:18,note:""},
    {n:"Small \u00B7 Subhead 2 (emphasis)",role:"Subhead 2 (emphasis)",font:"Roboto",style:"Medium",size:18,lead:23.4,track:0,caps:false,hyph:true,after:18,note:""},
    {n:"Small \u00B7 Intro",role:"Intro",font:"Roboto",style:"Regular",size:24,lead:31.2,track:0,caps:false,hyph:true,after:18,note:""},
    {n:"Small \u00B7 Body",role:"Body",font:"Roboto",style:"Regular",size:12,lead:18,track:0,caps:false,hyph:true,after:24,same:18,note:""},
    {n:"Small \u00B7 Small print",role:"Small print",font:"Roboto",style:"Regular",size:9,lead:13.5,track:0,caps:false,hyph:true,after:0,note:""}]},
  {group:"Medium",styles:[
    {n:"Medium \u00B7 Headline 8\u00D7",role:"Headline 8\u00D7",font:"Special Gothic Condensed",style:"SemiBold",size:114,lead:102.6,track:0,caps:false,hyph:false,after:57,note:""},
    {n:"Medium \u00B7 Headline 6\u00D7",role:"Headline 6\u00D7",font:"Special Gothic Condensed",style:"SemiBold",size:85.5,lead:76.95,track:0,caps:false,hyph:false,after:42.75,note:""},
    {n:"Medium \u00B7 Headline",role:"Headline",font:"Special Gothic Condensed",style:"SemiBold",size:57,lead:57,track:0,caps:false,hyph:false,after:28.5,note:""},
    {n:"Medium \u00B7 Eyebrow",role:"Eyebrow",font:"Special Gothic Condensed",style:"SemiBold",size:21.38,lead:25.65,track:0,caps:true,hyph:false,after:21.38,note:""},
    {n:"Medium \u00B7 Subhead",role:"Subhead",font:"Zilla Slab",style:"SemiBold",size:28.5,lead:31.35,track:0,caps:false,hyph:false,after:21.38,note:""},
    {n:"Medium \u00B7 Subhead 2",role:"Subhead 2",font:"Roboto",style:"Regular",size:21.38,lead:27.79,track:0,caps:false,hyph:true,after:21.38,note:""},
    {n:"Medium \u00B7 Subhead 2 (emphasis)",role:"Subhead 2 (emphasis)",font:"Roboto",style:"Medium",size:21.38,lead:27.79,track:0,caps:false,hyph:true,after:21.38,note:""},
    {n:"Medium \u00B7 Intro",role:"Intro",font:"Roboto",style:"Regular",size:28.5,lead:37.05,track:0,caps:false,hyph:true,after:21.38,note:""},
    {n:"Medium \u00B7 Body",role:"Body",font:"Roboto",style:"Regular",size:14.25,lead:21.38,track:0,caps:false,hyph:true,after:28.5,same:21.38,note:""},
    {n:"Medium \u00B7 Small print",role:"Small print",font:"Roboto",style:"Regular",size:10.69,lead:16.03,track:0,caps:false,hyph:true,after:0,note:""}]},
  {group:"Large",styles:[
    {n:"Large \u00B7 Headline 8\u00D7",role:"Headline 8\u00D7",font:"Special Gothic Condensed",style:"SemiBold",size:144,lead:129.6,track:0,caps:false,hyph:false,after:72,note:""},
    {n:"Large \u00B7 Headline 6\u00D7",role:"Headline 6\u00D7",font:"Special Gothic Condensed",style:"SemiBold",size:108,lead:97.2,track:0,caps:false,hyph:false,after:54,note:""},
    {n:"Large \u00B7 Headline",role:"Headline",font:"Special Gothic Condensed",style:"SemiBold",size:72,lead:72,track:0,caps:false,hyph:false,after:36,note:""},
    {n:"Large \u00B7 Eyebrow",role:"Eyebrow",font:"Special Gothic Condensed",style:"SemiBold",size:27,lead:32.4,track:0,caps:true,hyph:false,after:27,note:""},
    {n:"Large \u00B7 Subhead",role:"Subhead",font:"Zilla Slab",style:"SemiBold",size:36,lead:39.6,track:0,caps:false,hyph:false,after:27,note:""},
    {n:"Large \u00B7 Subhead 2",role:"Subhead 2",font:"Roboto",style:"Regular",size:27,lead:32.4,track:0,caps:false,hyph:true,after:27,note:""},
    {n:"Large \u00B7 Subhead 2 (emphasis)",role:"Subhead 2 (emphasis)",font:"Roboto",style:"Medium",size:27,lead:32.4,track:0,caps:false,hyph:true,after:27,note:""},
    {n:"Large \u00B7 Intro",role:"Intro",font:"Roboto",style:"Regular",size:36,lead:43.2,track:0,caps:false,hyph:true,after:27,note:""},
    {n:"Large \u00B7 Body",role:"Body",font:"Roboto",style:"Regular",size:18,lead:27,track:0,caps:false,hyph:true,after:36,same:27,note:""},
    {n:"Large \u00B7 Small print",role:"Small print",font:"Roboto",style:"Regular",size:13.5,lead:20.25,track:0,caps:false,hyph:true,after:0,note:""}]},
  {group:"X-Large",styles:[
    {n:"X-Large \u00B7 Headline 8\u00D7",role:"Headline 8\u00D7",font:"Special Gothic Condensed",style:"SemiBold",size:216,lead:194.4,track:0,caps:false,hyph:false,after:108,note:""},
    {n:"X-Large \u00B7 Headline 6\u00D7",role:"Headline 6\u00D7",font:"Special Gothic Condensed",style:"SemiBold",size:162,lead:145.8,track:0,caps:false,hyph:false,after:81,note:""},
    {n:"X-Large \u00B7 Headline",role:"Headline",font:"Special Gothic Condensed",style:"SemiBold",size:108,lead:108,track:0,caps:false,hyph:false,after:54,note:""},
    {n:"X-Large \u00B7 Eyebrow",role:"Eyebrow",font:"Special Gothic Condensed",style:"SemiBold",size:40.5,lead:48.6,track:0,caps:true,hyph:false,after:40.5,note:""},
    {n:"X-Large \u00B7 Subhead",role:"Subhead",font:"Zilla Slab",style:"SemiBold",size:54,lead:59.4,track:0,caps:false,hyph:false,after:40.5,note:""},
    {n:"X-Large \u00B7 Subhead 2",role:"Subhead 2",font:"Roboto",style:"Regular",size:40.5,lead:48.6,track:0,caps:false,hyph:true,after:40.5,note:""},
    {n:"X-Large \u00B7 Subhead 2 (emphasis)",role:"Subhead 2 (emphasis)",font:"Roboto",style:"Medium",size:40.5,lead:48.6,track:0,caps:false,hyph:true,after:40.5,note:""},
    {n:"X-Large \u00B7 Intro",role:"Intro",font:"Roboto",style:"Regular",size:54,lead:64.8,track:0,caps:false,hyph:true,after:40.5,note:""},
    {n:"X-Large \u00B7 Body",role:"Body",font:"Roboto",style:"Regular",size:27,lead:40.5,track:0,caps:false,hyph:true,after:54,same:40.5,note:""},
    {n:"X-Large \u00B7 Small print",role:"Small print",font:"Roboto",style:"Regular",size:20.25,lead:30.38,track:0,caps:false,hyph:true,after:0,note:""}]},
  {group:"Labels (all modes)",styles:[
    {n:"Label Large",role:"Label Large",font:"Roboto",style:"Medium",size:12.47,lead:17.46,track:0,caps:false,hyph:true,after:0,note:""},
    {n:"Label Medium",role:"Label Medium",font:"Roboto",style:"Medium",size:10.69,lead:14.96,track:0,caps:false,hyph:true,after:0,note:""},
    {n:"Label Small",role:"Label Small",font:"Roboto",style:"Medium",size:8.91,lead:12.47,track:0,caps:false,hyph:true,after:0,note:""}]}
  ];
  function child(coll, name, make) { var x = coll.itemByName(name); return x.isValid ? x : make(); }
  var doc = app.documents.length && confirm("Add the Iowa styles to the open document?\n\nChoose No to make a new document with specimen pages.")
    ? app.activeDocument : null;
  var specimen = !doc;
  if (!doc) {
    doc = app.documents.add();
    doc.documentPreferences.facingPages = false;
    doc.documentPreferences.pageWidth = "1500pt";
    doc.documentPreferences.pageHeight = "1600pt";
  }
  doc.viewPreferences.horizontalMeasurementUnits = MeasurementUnits.POINTS;
  doc.viewPreferences.verticalMeasurementUnits = MeasurementUnits.POINTS;
  var missing = {}, made = 0, pageIndex = 0, noSame = false;
  for (var g = 0; g < DATA.length; g++) {
    var grp = child(doc.paragraphStyleGroups, DATA[g].group, function () { return doc.paragraphStyleGroups.add({ name: DATA[g].group }); });
    var made_in_group = [];
    for (var i = 0; i < DATA[g].styles.length; i++) {
      var s = DATA[g].styles[i];
      var ps = child(grp.paragraphStyles, s.n, function () { return grp.paragraphStyles.add({ name: s.n }); });
      try { ps.appliedFont = s.font + "\t" + s.style; } catch (e) { missing[s.font + " " + s.style] = true; try { ps.appliedFont = s.font; ps.fontStyle = s.style; } catch (e2) {} }
      if (ps.appliedFont && ps.appliedFont.status !== undefined && ps.appliedFont.status !== FontStatus.INSTALLED) missing[s.font + " " + s.style] = true;
      ps.pointSize = s.size;
      ps.leading = s.lead;
      ps.tracking = s.track;
      ps.capitalization = s.caps ? Capitalization.ALL_CAPS : Capitalization.NORMAL;
      ps.hyphenation = s.hyph;
      ps.spaceBefore = 0;
      ps.spaceAfter = s.after + "pt";
      // Space Between Paragraphs Using Same Style. A version of InDesign without it lands in the catch.
      try { ps.sameParaStyleSpacing = s.same === undefined ? Spacing.SETIGNORE : s.same + "pt"; } catch (e) { noSame = true; }
      made++;
      made_in_group.push(s);
    }
    if (!specimen) continue;
    var page = pageIndex === 0 ? doc.pages[0] : doc.pages.add();
    pageIndex++;
    var b = page.bounds;   // [top, left, bottom, right]
    var tf = page.textFrames.add({ geometricBounds: [b[0] + 80, b[1] + 80, b[2] - 80, b[3] - 80] });
    var lines = [DATA[g].group];
    for (var k = 0; k < made_in_group.length; k++) lines.push(made_in_group[k].role);
    tf.contents = lines.join("\r");
    try { tf.paragraphs[0].appliedFont = "Roboto\tMedium"; tf.paragraphs[0].pointSize = 14; } catch (e) {}
    for (var k = 0; k < made_in_group.length; k++)
      tf.paragraphs[k + 1].applyParagraphStyle(grp.paragraphStyles.itemByName(made_in_group[k].n), true);
    if (made_in_group[0].note) {
      var nf = page.textFrames.add({ geometricBounds: [b[2] - 70, b[1] + 80, b[2] - 30, b[3] - 80] });
      nf.contents = made_in_group[0].note + ". Check with the design system team before using these styles.";
    }
  }
  var miss = [];
  for (var m in missing) miss.push(m);
  alert("Iowa paragraph styles: " + made + " styles in " + DATA.length + " folders." +
    (noSame ? "\n\nThis version of InDesign could not set the gap between two body paragraphs in a row. Set it by hand: README.md gives the value." : "") +
    (miss.length ? "\n\nFonts not installed on this computer (styles are set up and will work once they are):\n" + miss.join("\n") +
      "\n\nInstall them from Self-Service: University Brand Fonts." : ""));
})();
