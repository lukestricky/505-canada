insert into public.fleets (slug, name, region, description, captain_name) values
  ($d$alberta$d$, $d$Alberta$d$, $d$Alberta$d$, $d$The Alberta 505 fleet is mainly based at Wabamun Sailing Club with 5 – 505’s. The Wabamun 505 fleet boasts representation from across the province, with members from Red Deer and the newest member from Calgary. There are also a couple 505’s based in southern Alberta. In the past few years, The Alberta 505 Fleet has been reinvigurated and traveled the Alberta circuit of WSC, Calgary Yacht Club, St. Mary’s in Lethbridge and Brooks. We also try to encourage participation in the Pacific Northwest fleet regattas.$d$, $d$James Brown$d$),
  ($d$etobicoke$d$, $d$Etobicoke$d$, $d$Ontario$d$, $d$Based at the Etobicoke Yacht Club – a small fleet of boats have started sailing together and we’re excited to welcome them to the class!$d$, null),
  ($d$kingston$d$, $d$Kingston$d$, $d$Ontario$d$, $d$The Kingston fleet sails out of the Kingston Yacht Club, on Lake Ontario. Although not large in numbers, the Kingston fleet has some very competitive boats. Kingston has hosted more major 505 regattas than any other site in North America, owing to the great sailing conditions for which Kingston in known.

In 2019, Kingston will again host the North American Championships, August 21-24. This regatta plans to be a great event, with most of the top US 505 sailors expected, in addition to a good Canadian turn-out. Centrally located, with great winds and a reputation for running first class regattas, most 505ers can only dream of living in Kingston; the rest of us get to travel there for regattas.$d$, $d$Jeff Boyd$d$),
  ($d$ottawa$d$, $d$Ottawa (Fleet 4)$d$, $d$Ontario$d$, $d$The Ottawa fleet is strong and growing. We have 15 boats in the Nepean Sailing Club yard and at least 2 of those will be new boats on the line this year for Wednesday night club racing. We usually get about 10 boats for local club racing. The majority of the 505’s in Ottawa are at the Nepean Sailing Club (NSC) http://www.nsc.ca/nsc.htm and there are a few at the Lac Deschenes sailing club and Britannia Yacht Club as well.

The 505’s participate in 2 local regattas put on by the NSC every year. These are the Nepean One Design and the Fanfare Regatta. Fleet 4 also hosts an annual u25 Espoir Regatta to promote the class to young sailors.

Ottawa fleet members often travel to Eastern regattas in Kingston, Toronto and the Eastern Seaboard. In 2017, several teams from the fleet attended the 2017 SAP 5o5 Worlds in Annapolis.

Ottawa is active, growing, and would love to include anyone who is interested in 505 sailing in the Ottawa area.$d$, null),
  ($d$toronto$d$, $d$Toronto (Fleet 14)$d$, $d$Ontario$d$, $d$Welcome to Toronto’s thriving 5O5 fleet, based at the Outer Harbour Centreboard Club.

As of 2024, our fleet boasts six highly active boats and several others that join in the excitement less frequently. Each week, we have a mass-start club race, and an occasional highlight is a weekend 5O5 event in September. However, our primary focus is beyond racing; we are committed to introducing new 5O5 owners and sailors to our community while honing our skills in preparation for competition.

We travel to regattas in diverse locations, from local regattas in Kingston and Ottawa to events in New England, the mid-Atlantic, and the Florida Mid-Winter Championship. We eagerly participate in the North American and World Championships, wherever they are held.

The heartbeat of our fleet is our weekly group practice sessions, followed by insightful debriefs. We mix and match people, owners and non-owners alike, with various boats, ensuring everyone has the opportunity to grow skilled and enthusiastic drivers and crew.

The Toronto 505 fleet extends a warm welcome to sailors seeking the challenge, exhilaration, and joy of racing the world’s best dinghy. Renowned for its competitiveness, our class is equally celebrated for its welcoming, supportive, and fun atmosphere. We are particularly eager to encourage more women and young people to join our ranks, with a special emphasis on recruiting sailors with the size and agility to crew.

If you’re interested in joining us, whether you own a boat or not, reach out to Doug Watson via the contact us form, here. We can’t wait to get you on board.$d$, $d$Doug Watson$d$),
  ($d$vancouver$d$, $d$Vancouver (Fleet 1)$d$, $d$British Columbia$d$, $d$The 505 fleet In British Columbia is based out of the Kitsilano Yacht Club (KYC) sailing centre on English Bay in Vancouver (www.kitsilanoyachtclub.com). KYC is Vancouver’s neighbourhood sailing club located just west of the popular Kitsilano beach. KYC was founded in 1934 to foster amateur sailing and is home to many active one-design sailing fleets including the 505, Star, Martin 242, Lightning and Cal 20. There are also active and growing outrigger canoe, kayaking and SUP groups based out of KYC.

The BC 505 fleet participates in KYC’s Thursday night racing series and other club events throughout the sailing season including the Kitsilano Invitational in early July, the Bluenose Regatta in November and a couple of popular long-distance races which offer a nice change from the normal round-the-buoys format. Fleet One has hosted several Canadian and regional championship events at KYC as well as in nearby Squamish to take to take advantage of its famous windy conditions and beautiful venues. Fleet One also hosted the 1995 505 North American Championships, and the 2013 505 Pacific Coast Championships at KYC.

Although Fleet One is primarily based out of Vancouver, it is closely integrated with other regional fleets based in Bellingham, Port Townsend and Seattle just south of the border in Washington State. Together, the four Fleets try to co-ordinate a racing schedule that aims at maximizing participation in the region. The close proximity, despite the CAN/US border means many boats/teams are eager to trailer their boats the short trip to allow active and fun competition for regional honours.

The 505 fleet members are always happy to showcase the boat to interested sailors.$d$, $d$Cynthia Des Brisay$d$)
on conflict (slug) do nothing;

insert into public.membership_tiers (code, name, description, price_cents, sort) values
  ('full',   'Full',              'Full member.',                  7500, 1),
  ('crew',   'Crew',              'Crew member.',                  4000, 2),
  ('youth',  'Youth (under 25)',  'Sailors under 25.',             2500, 3),
  ('family', 'Family',            'Household membership.',        10000, 4)
on conflict (code) do nothing;

-- BEGIN SCRAPED CONTENT
-- Generated by scripts/scrape/scrape.mjs. Do not edit by hand.

insert into posts (slug, title, excerpt, body_md, cover_path, author_id, author_name, published_at, source_url) values
  ($q$kitsilano-invitational-regatta-2025$q$, $q$Kitsilano Invitational Regatta 2025$q$, $q$Thank you to the KYC Regatta organizing committee and Cynthia Des Brisay for arranging 5O5 participation in the Invite and for hosting the class. It was great to see everyone. Wish it was just like…$q$, $md$Thank you to the KYC Regatta organizing committee and Cynthia Des Brisay for arranging 5O5 participation in the Invite and for hosting the class. It was great to see everyone. Wish it was just like old times, and in many good ways it was. In some ways, it was better.

Loved seeing PVG, Pierre, the Fighting Ladies and Tom. Cynthia and Charles were in outstanding form. Cynthia’s house is as graciously appointed for hosting as ever. The view just keeps getting better. Baker and the moon put on an exceptional show Friday night. Nice to see Phil in the yard getting animated about being in the fleet again some day. (And have the Americans say they would like to see that.)

The 5O5 is still beautiful and sailing it is still pure joy. Tom, great sailor that he is, is still learning about driving the 5O5, but that’s nothing new, and he is filled with hope and soaking up improvement like a sponge. While I’m listing good things, I loved seeing Brian and Brendan Trainor, father and son, rocking it in Banshee. (Also loved seeing the ladies take bronze.)

Congrats to the victors, Pierre and Paul, with an unblemished streak of bullets, hard earned. Looking forward to the next one.

Results are here: https://docs.google.com/spreadsheets/d/1HedXTHpBBezK6ODSZZ78Teo6WM5QA4BzqLpxU6zuY_Y/edit?usp=drive_link and on http://www.kitsilanoyachtclub.com$md$, null, null, $q$Evan Jennings$q$, '2025-07-16T00:47:00.000Z', $q$https://505.ca/kitsilano-invitational-regatta-2025/$q$)
  on conflict (slug) do nothing;

insert into posts (slug, title, excerpt, body_md, cover_path, author_id, author_name, published_at, source_url) values
  ($q$ullman-tuning-guide$q$, $q$Ullman Tuning Guide$q$, $q$505 Tuning Sheet by Howard Hamlin Jay Glaser at Danger Sails has numerous main and jib patterns. After testing all of them and in various combinations, we have settled in on one main and jib…$q$, $md$505 Tuning Sheet by Howard Hamlin

Jay Glaser at Danger Sails has numerous main and jib patterns. After testing all of them and in various combinations, we have settled in on one main and jib combination that is really fast in all conditions. In making that determination, we also placed a large emphasis on evaluating the speed of others. Bruce Edwards and Dave Shelton had placed 3rd at the 1989 World’s using the same main and jib combination I am referring to. Mike Punnett and Scott Ikle, considering their very light weight, have very successfully used this same main and jib combination. The jib pattern we are referring to is known as the Short Luff All Purpose Jib (long luff for non-launcher boats). The mainsail pattern is referred to as the All Purpose Main.

BASIC SETUP

1.  Centerboard. The leading edge of our centerboard in 8’5-1/2″ from the transom.
2.  Mast Step. The aft edge of our mast at the butt is 10’1-1/4″ from the transom. I personally believe that this dimension is not that critical, although the general consensus is that the mast should be placed as far aft as possible.
3.  Spreader Height. Our spreader bracket is located on the mast 10’2″ above the deck. I also feel that this dimension is not that critical.
4.  Spreader Dimensions. I believe it is inappropriate to compare spreader dimensions on one boat to another due to the multiple variables such as spreader height, hound height and chain plate locations. However, for your own boat, I do believe it is useful to keep a record of spreader tip-to-tip and deflection dimensions, for purposes of making changes or repeating dimensions on a new mast. Over the years, I have tried many different spreader dimensions and found that I always come back to something very close to the following dimensions. If you drew a straight line between the point at which a shroud exits the mast and the chainplate, the spreader should be approximately 1″ forward of that line and 1″ out to the side. If the trapeze hound is located very close to the shroud hound, this test can be made very easily by holding the trapeze ring at the chainplate and then by sighting upwards and evaluating the distance between the trap wire and the spreader tip. To be consistent, I always make this analysis when the mast is upright (rake at approximately 25’7″), the rig tension just snug, and with no prebend in the mast.
5.  Shroud Hounds. We have two hounds heights, high and low. In the high hound location, the shroud exits the mast 10″ above the forestay exit. We use the high hound location almost all the time, unless we are very confident a regatta is going to be sailed consistently in overpowering conditions. For example, we used the low hound location at the 1990 North American Championships in San Francisco. In the low hound setting, the shrouds exit the mast 1- 1/2″ above the forestay exit.
6.  Trapeze Hounds. I believe the trapeze hound should be close to the shroud hounds. Ours are approximately 2″ above the shrouds.
7.  Side Bend. In order for the boat to have the same speed on each tack, I believe that it is critically important that the side bend behaves the same on each tack. I also believe that this is the only culprit in a 505 which would cause unequal speed/performance on each tack. There are two causes for the mast to not behave the same on each tack: 1) the mast is not set up properly side-to-side in the boat, and 2) the mast has permanent side bend (all masts have some). The process of setting the mast up begins in the dinghy park. With the rig upright (i.e., no rake) and a slight bit of rig tension, adjust the mast ram so there is no bend. Without a main on, put your eye against the aft edge of the luff groove, and sight up the mast. If there is even the slightest bend to the rig, loosen the shrouds and make adjustments to them until the mast is perfectly straight sideways. For example, if the mast tip bends off to starboard, then ease off the starboard shroud. If, after making these adjustments, the mast bend is not perfectly straight sideways from the tip to the gooseneck, then it is probably a result of some permanent bend in the mast. If this is the case, continue to make the adjustments until the mast makes an “S” shape which is evenly balance an each side. Now comes the water test. In moderate trapezing conditions, have the crew drive from the wire, go forward, put your eye on the luff groove of the mast, and sight upward. When the main is all the way in, I believe that when sighting between the gooseneck and hounds, the mast at the spreader should be in the slot \[bend to leeward\] approximately 1″. The mast tip will always be falling off to leeward, so I tend not to pay too much attention to what is going on above the hounds. Next, while sighting up the luff groove, have the crew slowly ease the main out until the end of the boom is approximately at the corner of the transom. While this is taking place, focus on what is happening to the side bend of the mast in the area of the spreaders. It is my belief that, while easing the main as described, the mast bend should go from 1″ to leeward to straight or just slightly popping to weather. Now tack over to the other tack and repeat the same procedure. If the mast is not behaving the same on each tack, you need to make adjustments. For example, lets say that, with the main all the way in, the mast at the spreaders is further in the slot on starboard tack than on port. In this case you would need to ease off on the starboard shroud.

ON THE WATER ADJUSTMENTS

1.  Rake. We do measure our rake, although I believe our most upright setting is approximately 25’7″ with a tape shackled to the mainsail and measuring to the center of the transom through a transom hole. In drifter conditions (drifter conditions being any time you cannot keep both the driver and the crew on the weather tank, approximately 0-4 knots), we rake back 3/4 of the way to maximum. Raking in drifting conditions accomplishes two very important things, first, it induces bend in the mast (Assuming you have an uphaul on your ram or it is pinned below) and second, it shifts the center of effort of the sails aft, giving you weather helm. When the wind velocity is between a “drifter” and overpowered, we stand the rake all the way up. I would define overpowered as being that point at which you cannot pull the main to centerline during the lulls. As you get more and more overpowered, we ease the rake back incrementally until the boom scrapes on the tiller during a tack.
2.  Rig Tension. We have no numbers or marks on our rig tension control. In drifter conditions, assuming you are using the proper amount of prebend, the shrouds will never go slack due to the ram pulling forward on the mast, and since there is virtually no leech tension in these conditions, minor changes in rig tension can dramatically effect the forestay sag. In drifter conditions, we adjust our shroud tension until the forestay sag looks similar to what it would look like in 8-12 knots. In anything between a drifter and overpowered conditions, we pull on the rig tension just to the point where the slack in the leeward shroud is taken up. Once into overpowered conditions, we incrementally pull on more and more rig tension as the wind blows harder and harder. Keep in mind that if the boom starts coming to centerline in the lulls, you might want to start easing rig tension off.
3.  Mast Ram. Once we have found the proper settings for a particular mast sail combination, we never adjust the mast ram again, except for pre-bending in drifter conditions. Since we rarely adjust the ram, we have no uphaul purchase, but rather, we just have a locking device underneath the car on the mast, which holds the ram up. I much prefer this over an uphaul purchase because you have a positive constant setting. Keep in mind that even a 1/2″ change in mast ram setting can make a dramatic difference in sail shape and speed. Therefore, we have found it quite important to pin the mast ram in place once the proper setting has been found. In the case of the Danger (All Purpose) main, the proper setting can best be duplicated as follows; with the rig tension just snug and no prebend in the mast, set the rake at 25’7″. Then pull the main halyard tight while holding it against the aft edge of the mast just above the gooseneck. Now induce prebend into the mast until the maximum distance between the aft edge of the mast and the main halyard is 1 5/8″. On our boat, this maximum distance was found approximately 2′ below the spreaders. Once you have found the magic setting, you never need to move the mast ram again, except as I mentioned in the drifter conditions, in which case, we induce more prebend by pushing the mast ram up 3/4″.
4.  Outhaul. In drifter conditions or overpowered conditions, we take the outhaul all the way out. For conditions in between that, we let if off no more than 1″.
5.  Cunningham. Until we are overpowered, we do not use any cunningham, except to pull out some of the wrinkles if we don’t like looking at them. As we get more and more overpowered, we pull on more an more cunningham.
6.  Vang. We use end boom sheeting and therefore, use the vang to obtain leech tension in all but drifter conditions. To help determine how much vang to use, we have several tell tales on the leech of the main in the area near the top batten. We typically vang to the point where those tell tales are stalled approximately 70% of the time. However, if you get in a particular tactical situation where you want to point higher, we might apply more vang and stall the tell tales approximately 90% of the time. Over about 15 knots, we found that you cannot use the tell tales any longer, for they are flowing all the time. In those conditions we just set it where the twist looks about right.
7.  Jib Leads. We almost never change our jib lead setting, and the only time we do is when experimenting to try to find a possibly faster setting. Since we use rake to depower, it causes the jib to twist off as you rake back, therefore, there is no need to move the leads. To move them forward or aft for choppy or smooth water, we just have not found to be effective and therefore, we chose to keep out life simple and put them in one spot and leave them there. On our boat, which is a 1980 Hamlin Launcher model, the jib lead is set at a point where the jib sheet enters the turning block 10-1/2″ above the floor and 84″ forward of the aft edge of the transom.
8.  Jib Sheet. On our boat, we have one mark on each jib sheet. The mark is located at the jib lead block when sailing in moderate conditions. I prefer to use white seizing line wrapped about 20 times around the sheet, such that you get a 1/2″ wide mark, which is quite easy to see providing you have colored jib sheets. Another advantage to using seizing line is that you could move the mark if you found that it is not in the right location. I believe the jib sheet tension is one of the most important adjustments on the boat. Sometimes a 1″ difference in the jib sheeting can be the difference between the fastest boat upwind or just another one of the good boats. Therefore for us to sail without marks on the jib sheet so that we can easily duplicate settings would be immensely difficult. Now lets talk about where the jib sheet mark in in varying conditions. Once again, assuming you have the mark such that it is at the jib sheet block in moderate (10-14) knot air, the mark would gradually get further out from the block in lighter and lighter air to as much as 2″. As you rake in overpowering conditions, the mark starts coming through the block as much as 2″ when in maximum rake. The best method I have found for determining the proper sheet tension is to do the following; when tuning or racing near another boat, keep sheeting the jib in harder and harder. As you point higher, you will lose speed, but typically, the height gain is greater than the loss in speed. Then you will get to a point where it is about an even trade-off between height and speed. As you trim the jib harder, you cannot gain any more height and the boat speed drops dramatically. Hopefully, all the while, you have been making a mental note of where the jib sheet mark is. The optimum tension is that point where there seems to be an even trade off between height and speed. At any given wind velocity, the optimum point will change with different sea conditions.. In rough water, it might be out 1″, and in smooth water, it might be in an 1″.
9.  Jib Luff Tension. Whether you pull up on a jib halyard or down at the tack, it has the same effect. If you use the halyard method, make sure that the dead end to your halyard purchase is attached to your forestay purchase such that as you change rake, there is not change in the luff tension. Until overpowered, we just pull on enough luff tension to pull the wrinkles out of the luff of the jib. Once overpowered, we start pulling on the luff tension harder and harder as the wind increases. By pulling on the luff tension, it not only keeps the draft foreward, but more importantly, it has a dramatic effect on reducing forestay sag, and thereby flattening the jib.
10.  Spinnaker Pole Topping Lift. The pole height can dramatically effect the spinnaker performance. Start by copying those who are faster than you. Raising the pole powers up the spinnaker, lowering it depowers the spinnaker. It has the same effect of moving a lead forward or aft.
11.  Center Board. While sailing upwind, we keep our center board all the way down until significantly overpowered (18 knots +) and then we gradually start pulling it up maybe 2″ or 3″.

Being a relatively open class design, the 505 has many adjustable controls. Our feeling is that the more controls you have, the greater the chance that one of those controls is not right, causing you to go slower, not faster. Therefore, our approach has always been to minimize the number of adjustments as much as possible. By fixing the mast ram and jib leads in one position, it eliminates two variables and greatly increases our probability of getting the other variables correct. Our prerace adjustments consist of setting the rake, the jib luff tension, and the outhaul. While racing, we usually only have to be concerned about jib sheet tension, vang, and cunningham. If the wind velocity changes significantly, we only have to adjust the rake.

Good luck, and above all else, if you are not going fast, copy what is and remember to never stop asking questions.$md$, null, null, $q$Content Elf$q$, '2025-06-10T16:29:00.000Z', $q$https://505.ca/ullman-tuning-guide/$q$)
  on conflict (slug) do nothing;

insert into posts (slug, title, excerpt, body_md, cover_path, author_id, author_name, published_at, source_url) values
  ($q$505-boom-design-by-barney-harris$q$, $q$505  Boom design by Barney Harris$q$, $q$$q$, $md$![](content/legacy/505-boom-design-by-barney-harris/505_outhaul_w_flattener.jpg)$md$, $q$content/legacy/505-boom-design-by-barney-harris/505_outhaul_w_flattener.jpg$q$, null, $q$Content Elf$q$, '2025-06-10T16:25:00.000Z', $q$https://505.ca/505-boom-design-by-barney-harris/$q$)
  on conflict (slug) do nothing;

insert into posts (slug, title, excerpt, body_md, cover_path, author_id, author_name, published_at, source_url) values
  ($q$pictures-of-cb-gasket-install-craig-thompson$q$, $q$Pictures of CB Gasket Install – Craig Thompson$q$, $q$Craig Thompson on 505 Centerboard gaskets As with Howie, I have tried a lot of different materials and installation techniques. Gaskets are most certainly the hardest thing to get right on a 505, but…$q$, $md$Craig Thompson on 505 Centerboard gaskets

As with Howie, I have tried a lot of different materials and installation techniques. Gaskets are most certainly the hardest thing to get right on a 505, but there are some ways to make it a bit less painful. Most recently, I am using folded dacron stuck together with a double sided tape (but not sewn and no mylar). Here are some pictures of an installation I just finished on an Ovington (1st generation hull): [https://photos.app.goo.gl/nWJBC7jQXUNisG1cA](https://photos.app.goo.gl/nWJBC7jQXUNisG1cA)

On your specific questions:

Do people place gasket on at front then stretch from back and place rest of screws?

I have found this aggressive stretching using a purchase and vice grips to be a “defect support system” for the sewn gaskets and for the screws twisting the gasket material when being tightened. If you don’t sew the dacron, they lay very flat on their own. If you pre-punch the material with a hole punch, the material does not twist as you tighten the screws. I lay out the holes on a flat surface by taping down the gaskets with masking tape and slight tension, then using the keelbands as a hole guide and measuring for the desired overlap at each location. In general, I target 0mm overlap at the leading edge, 10mm overlap at the trailing edge (noting that both flaps should be very similar length at this location so they meet in the center), and 20mm overlap at the back of the trunk. The hardest part of getting this result is stretching/bending the gasket at the front to achieve 0mm at the leading edge and 10mm at the trailing edge. I cut some relief notches to help with this. Once happy with the layout, mark the holes and punch with a gasket punch that is about 2-3x larger than the screw diameter (to allow additional stretching/positioning/wiggle room when placing on the boat)

Do you then open front again to place rubber sealing gasket?

When installing the gaskets to the boat, I use double stick tape and again tension the material slightly by hand as it lays down to get everything smooth and flat. Once both flaps are stuck down at the desired location, you can install the keelbands. A side benefit of pre-punching all the screw holes in the dacron and rubber is that you create a nice little cavity to dab in sealant before you install the keelbands on top. I install the long side strips first, then the front plate and rubber last. On my latest installation, I did not glue the rubber to the front plate as I have done in the past. This seems to work fine. 

Any preference of single rubber piece vs 2 pieces laid in overlapping “V” pattern? 

Without a doubt, a single rubber piece is superior to the 2 piece overlapping thing that Holger does. Natural latex is superior in both stretch and tear resistance to any other synthetic rubber. The downside has always been that it tends to break down and become hard/brittle quickly. After many years of searching and many failed experiments, I have finally found the perfect natural latex rubber that doesn’t break down. This stuff is amazing and works perfectly with the 2.4mm thick front plate and 3.0mm side strips to achieve a consistent (and legal even prior to the rule change) keelband thickness. I have a bunch of it available for purchase if you need some. Another challenge with natural latex rubber is cutting it cleanly as it is so tear resistant. I have found that a rotary cutter (like a razor sharp pizza cutter) on a self healing cutting mat cuts it like a hot knife through butter. You can even run the cutter along a flat straight edge to get perfectly straight lines. To cut the throat of the rubber where the CB will touch, mark for where you want the engagement point (I do this with the CB at 4″ up from vertical) and use a large gasket punch to cut a hole at this location. I then cut lines tangent to this circle to the aft edge of the keelband plate. You also need to pre-punch the screw holes in the rubber to prevent twisting/puckering.Larry’s Thoughts:

Ali;

Attached is the instructions I send with the gaskets.  I still think that the sewn edge, mylar and front stitched together work well, as well as stretching.  The front cover is much less than 1/8”, and latex will probably tear early.  The rubber material that Craig has is really good.  With the G10 front piece more of those screws can be installed.  Punching with an awl is quite easy after stretching.

[![](content/legacy/pictures-of-cb-gasket-install-craig-thompson/CB-slot-gasket-install-text-pdf.jpg)](content/legacy/pictures-of-cb-gasket-install-craig-thompson/CB-slot-gasket-install-text.pdf)$md$, $q$content/legacy/pictures-of-cb-gasket-install-craig-thompson/CB-slot-gasket-install-text-pdf.jpg$q$, null, $q$Content Elf$q$, '2025-06-10T16:21:00.000Z', $q$https://505.ca/pictures-of-cb-gasket-install-craig-thompson/$q$)
  on conflict (slug) do nothing;

insert into posts (slug, title, excerpt, body_md, cover_path, author_id, author_name, published_at, source_url) values
  ($q$old-tuning-guide$q$, $q$Old Tuning Guide$q$, $q$$q$, $md$[![](content/legacy/old-tuning-guide/TUNING-THE-505-RIG-by-Steve-Taylor-pdf.jpg)](content/legacy/old-tuning-guide/TUNING-THE-505-RIG-by-Steve-Taylor.pdf)$md$, $q$content/legacy/old-tuning-guide/TUNING-THE-505-RIG-by-Steve-Taylor-pdf.jpg$q$, null, $q$Content Elf$q$, '2025-06-10T16:11:00.000Z', $q$https://505.ca/old-tuning-guide/$q$)
  on conflict (slug) do nothing;

insert into posts (slug, title, excerpt, body_md, cover_path, author_id, author_name, published_at, source_url) values
  ($q$waterat-mast-specs-for-505$q$, $q$Waterat mast specs for 505$q$, $q$This is a solid spec, but does not reflect the higher hoist for the longer luff spinnaker, or the various systems for helping the upper mast handle that load, such as upper trap “wires” and trap…$q$, $md$This is a solid spec, but does not reflect the higher hoist for the longer luff spinnaker, or the various systems for helping the upper mast handle that load, such as upper trap “wires” and trap twigs.

[![](content/legacy/waterat-mast-specs-for-505/wateratmastspecs-pdf.jpg)](content/legacy/waterat-mast-specs-for-505/wateratmastspecs.pdf)$md$, $q$content/legacy/waterat-mast-specs-for-505/wateratmastspecs-pdf.jpg$q$, null, $q$Content Elf$q$, '2025-06-10T16:08:00.000Z', $q$https://505.ca/waterat-mast-specs-for-505/$q$)
  on conflict (slug) do nothing;

insert into posts (slug, title, excerpt, body_md, cover_path, author_id, author_name, published_at, source_url) values
  ($q$2025-505-canadians-and-nas-in-kingston$q$, $q$2025 505 Canadians and NAs in Kingston$q$, $q$Mark your calendars. NORs will start appearing late January/February. Canadian Championships Saturday-Sunday August 16-17 At Portsmouth Olympic Harbour as part of CORK North American Championships…$q$, $md$Mark your calendars. NORs will start appearing late January/February.

**Canadian Championships**

Saturday-Sunday August 16-17

At Portsmouth Olympic Harbour as part of [CORK](https://cork.org)

**North American Championships**

Wednesday-Sunday August 20-24

At the [Kingston Yacht Club](https://kingstonyachtclub.ca)

Co-chairs:

Jeff Boyd                [jboyd.19505@gmail.com](mailto:jboyd.19505@gmail.com)

Renka Gesing        [renka.gesing@gmail.com](mailto:renka.gesing@gmail.com)$md$, null, null, $q$PaulPlace$q$, '2025-01-17T19:01:00.000Z', $q$https://505.ca/2025-505-canadians-and-nas-in-kingston/$q$)
  on conflict (slug) do nothing;

insert into posts (slug, title, excerpt, body_md, cover_path, author_id, author_name, published_at, source_url) values
  ($q$how-sails-are-designed-and-made-and-how-the-ksl-505-spinnaker-was-designed$q$, $q$How Sails are Designed and Made, And How the KSL 505 Spinnaker Was Designed$q$, $q$Sail Design and 505 Spinnaker DesignDownload Sail Design and 505 Spinnaker DesignDownload$q$, $md$[Sail Design and 505 Spinnaker Design](content/legacy/how-sails-are-designed-and-made-and-how-the-ksl-505-spinnaker-was-designed/Sail-Design-and-505-Spinnaker-Design.pdf)[Download](content/legacy/how-sails-are-designed-and-made-and-how-the-ksl-505-spinnaker-was-designed/Sail-Design-and-505-Spinnaker-Design.pdf)$md$, null, null, $q$Content Elf$q$, '2024-10-07T00:46:00.000Z', $q$https://505.ca/how-sails-are-designed-and-made-and-how-the-ksl-505-spinnaker-was-designed/$q$)
  on conflict (slug) do nothing;

insert into posts (slug, title, excerpt, body_md, cover_path, author_id, author_name, published_at, source_url) values
  ($q$fall-training-toronto-ontario-weekend-summary$q$, $q$Fall Training – Toronto Ontario – Weekend Summary$q$, $q$The Toronto 5o5 fleet came together for a 2 day training camp Sept 28/29. Hosted by OHCC, both days delivered 15+ knt winds out of the East and made for a great fall event. The first day was sailed…$q$, $md$The Toronto 5o5 fleet came together for a 2 day training camp Sept 28/29. Hosted by OHCC, both days delivered 15+ knt winds out of the East and made for a great fall event. 

The first day was sailed primarily in the Outer Harbour boundaries with flat water, 15knts  from the north east, with gust 20+ knts and the offshore shifty conditions made for challenging wire to wire reaching conditions and a chance for the boats to compare upwind depowering techniques. 3 boats participated, with Ali in the OHCC coach Rib taking videos. By the end of the day the team were spent, with Simon and Conner winning the contest for time in the water.  The gang had a meaningful de-brief at the club and moved on to the Auld Spot where we were met by past 5o5 sailor Peter Hale , having dragged himself to the bar (on crouches!), where we had a few beers, dinner, and swapped stories. 

Peter Hale 

The second day the fleet ventured out beyond the shelter of the outer harbour and into the big easterly waves on the lake. Consistent 15 to 18knts with 3 to 5 ft waves made for ideal 505 conditions! The fleet was joined by crews Drake and Patrick, bumping the boat count to 4 plus coach Rib. Plenty of upwind and reaching practice, with all four boat progressively getting faster as the day progressed.

Big shout out to OHCC for hosting and providing use of the coach Rib, which made for a bigger, better and more importantly safer event. Shout outs to Ali and Shona for making he trip in and proving great insights.

![](content/legacy/fall-training-toronto-ontario-weekend-summary/IMG_4152-scaled.jpeg)

![](content/legacy/fall-training-toronto-ontario-weekend-summary/20240929_115608-scaled.jpg)

Other links to the weekend:

[https://photos.google.com/share/AF1QipPY1ngLWoyc1SW6cU8UwTdf0MXmM5TbIZT2uPYUfoMr51VjDvNbTo6JYFVEWEx0xA/photo/AF1QipN9iwKqd-BxAih28XUA9uFSr2ggrCFrzLV7C1k?key=VGpTM0psSEdIRU5BOGhYOUt6VWt0RGl5Y0tUSlhB](https://photos.google.com/share/AF1QipPY1ngLWoyc1SW6cU8UwTdf0MXmM5TbIZT2uPYUfoMr51VjDvNbTo6JYFVEWEx0xA/photo/AF1QipN9iwKqd-BxAih28XUA9uFSr2ggrCFrzLV7C1k?key=VGpTM0psSEdIRU5BOGhYOUt6VWt0RGl5Y0tUSlhB)

[https://photos.google.com/share/AF1QipPY1ngLWoyc1SW6cU8UwTdf0MXmM5TbIZT2uPYUfoMr51VjDvNbTo6JYFVEWEx0xA/photo/AF1QipMhZg1MI8Cb_VZ807WFSaONjG9Ncei-BD4A9hg?key=VGpTM0psSEdIRU5BOGhYOUt6VWt0RGl5Y0tUSlhB](https://photos.google.com/share/AF1QipPY1ngLWoyc1SW6cU8UwTdf0MXmM5TbIZT2uPYUfoMr51VjDvNbTo6JYFVEWEx0xA/photo/AF1QipMhZg1MI8Cb_VZ807WFSaONjG9Ncei-BD4A9hg?key=VGpTM0psSEdIRU5BOGhYOUt6VWt0RGl5Y0tUSlhB)$md$, $q$content/legacy/fall-training-toronto-ontario-weekend-summary/IMG_4152-scaled.jpeg$q$, null, $q$Content Elf$q$, '2024-10-01T16:15:00.000Z', $q$https://505.ca/fall-training-toronto-ontario-weekend-summary/$q$)
  on conflict (slug) do nothing;

insert into posts (slug, title, excerpt, body_md, cover_path, author_id, author_name, published_at, source_url) values
  ($q$2024-canadian-505-championships-regatta-report$q$, $q$2024 Canadian 505 Championships – Regatta Report$q$, $q$This years Canadian national 505 Championships was a true reflection of the exciting new ‘vibe’ that is happening here in Eastern Canada: Big fleet, Five Out-of-Towners, and Family teams (partners,…$q$, $md$This years Canadian national 505 Championships was a true reflection of the exciting new ‘vibe’ that is happening here in Eastern Canada: Big fleet, Five Out-of-Towners, and Family teams (partners, kids/parents). Most notable was the huge range of ages from hot young sailors to John Moss on RC committee boat who actively raced 505 in the 70s.

Being Canada, winters come early and the weather gods thought it would be a good idea to remind folks that the seasons are changing. A cold front arrived Saturday morning and stayed for the entire weekend. It meant for some cold, wet and windy conditions, that even the famous Californian teams would be pleased with.

Sailing in breeze requires a different mind set and with time, the comfort zone becomes more established. And it is conditions like this is where dreams are made of, but it was also a time to test how strong your boat is put together. The winter repair list became quickly evident, both major and minor.

Being the national championships, the Ottawa Fleet took the opportunity to combine the event to acknowledge retiring sailors. We bid farewell to John Bryant who over the years has schooled us all on tactical racing and how to make a boat go fast in light shifty conditions. And the team of Chris Gilles and Clarissa Bush, who were major fleet builders, event organizers and a wealth of knowledge of the 505 class. Clarissa was also a former top female skipper at NAs a few years back.

Of course, it wouldn’t be a proper regatta without a lovely dinner and exhaustive de-brief session following each day. After hot showers, and warm clothes: the fleet settled in to an enormous dinner and chat. Long time sailor Ali Meller, and now the owner of the Kingston Sail Loft, was a competitor and it was pleasure to have a sail maker join us because it brings the discussion of sail trim to a whole new level.

As for results, in true Canadian fashion it was a three way tie for first place. Maybe we say sorry too much but mathematically it had to boil down to the young guns of Luke Strickland and Christian Voyer in third place, and the husband and wife teams of Shona Moss and Stephen Lovshin in second and Dave Adams and Debbie Ashby taking first.

And finally, a big thank you to Marie Gendron for organizing the food and dealing with all the hidden tasks of running a regatta. Rob Voyer as chief cook. And of course the event would also not be possible with our amazing spokesperson Paul Place and president of the Canadian 505 Association. We would not be the fleet that we are without all these amazing people.

This concludes our season. We end on a note of promise and excitement for next year. The NAs are coming to Kingston next August, which has spawned chatter about actually “training” for regattas, what to get loved ones for Christmas presents, or who can we get into a boat and reunion tours by former teams.

Sail flat, Sail Fast……Send it.

![](content/legacy/2024-canadian-505-championships-regatta-report/img_1234.jpg)

For results: [https://nsc.ca/nsc_racing/fanfare/results/fanfare-2024-results.htm](https://nsc.ca/nsc_racing/fanfare/results/fanfare-2024-results.htm)$md$, $q$content/legacy/2024-canadian-505-championships-regatta-report/img_1234.jpg$q$, null, $q$Content Elf$q$, '2024-09-09T18:41:00.000Z', $q$https://505.ca/2024-canadian-505-championships-regatta-report/$q$)
  on conflict (slug) do nothing;

insert into posts (slug, title, excerpt, body_md, cover_path, author_id, author_name, published_at, source_url) values
  ($q$got-trailer-well-travel$q$, $q$Got trailer……Well Travel$q$, $q$It is so exciting seeing the next generation prepare for the future of 505 sailing. Congrads to Luke and Christian for their forward thinking and getting ready for their next 505 adventure. But of…$q$, $md$It is so exciting seeing the next generation prepare for the future of 505 sailing.

Congrads to Luke and Christian for their forward thinking and getting ready for their next 505 adventure.

But of course we cannot over look the support of Rob Voyer (father of Luke) for overseeing the project and building something that is going to be safe and solid on the highway because we all all have our war stories of breakdowns on the road.

(Also a big shout out to [Nepean Sailing Club](https://nsc.ca/) for donating the chassis. Their support of dingy sailing is very much appreciated.)

![](content/legacy/got-trailer-well-travel/IMG_20240825_135925451-scaled.jpg)$md$, $q$content/legacy/got-trailer-well-travel/IMG_20240825_135925451-scaled.jpg$q$, null, $q$Content Elf$q$, '2024-08-26T23:38:00.000Z', $q$https://505.ca/got-trailer-well-travel/$q$)
  on conflict (slug) do nothing;

insert into posts (slug, title, excerpt, body_md, cover_path, author_id, author_name, published_at, source_url) values
  ($q$lake-sunapee-yacht-club-invitational$q$, $q$LAKE SUNAPEE YACHT CLUB INVITATIONAL$q$, $q$Author: Marie Gendron Nine 505 teams participated in the Lake Sunapee Yacht Club Invitational in NH, USA on August 24-25 with four of those teams coming from Ottawa: Luke Strickland and Christian…$q$, $md$Author: Marie Gendron

Nine 505 teams participated in the Lake Sunapee Yacht Club Invitational in NH, USA on August 24-25 with four of those teams coming from Ottawa: Luke Strickland and Christian Voyer (the sons team), Larry Strickland and Rob Voyer (the fathers team), Debbie and Dave and Marie and Andrew Gesing.  

If you think that the winds are shifty on Lake Deschenes you have not sailed on Lake Sunapee. Lake Sunapee that is surrounded by small mountains, so it offers lake racing at it’s “best”. This is another way of saying lots of crazy shifts, lots of opportunities to catch up or lose it all.

The winds were very light, we were lucky to get in three races on Saturday, thanks to the responsive race committee. 

  
Somehow, the top sailors always find their way to the front of the fleet in lake or ocean racing  
conditions. Gate starts were in place and racing was close.

The regatta was won by the local sailors and regatta organizer, Duane Delfosse and Mike Hull with 8 pts, second place with also 8 pts, Paul Taylor and Sol Marini and 3 rd place with 9 pts (the legend himself) Tom Kivney sailing with this time with John Ingles (the 2023 ECC regatta organizers).

  
NSC’s Luke and Christian , sailing Jeff Boyd’s blue boat, placed 4 th only 2 points form 3 rd  
place, with a 3 rd , 6 th and 2 nd places. Thanks to Andrew Gesing magic, Marie and Andrew place 2 nd and 5 thbut dead last in the 3 rd race.

  
LSYC was a very nice club, with over 100 years of sailing activities and a superb view on the lake and onthe Sunapee Ski Hill. The Start and the ILCA fleets were also part of the event.

Duane found billet to all the Canadian teams. The regatta provided t-shirt to everyone, an all-you-can-eat superb buffet dinner.

Report by Duane

Lake Sunapee Invitational

On August 24-25 nine 505s convened at beautiful Lake Sunapee in New Hampshire for the Lake Sunapee Invitational.  Three classes were invited, Star boats, ILCA (Laser) and 505s. This was the second of two multiclass events sponsored by Lake Sunapee Yacht Club, the other being a Viper and Flying Scott event this past spring.   Teams travelled from Ottawa, Massachusetts, Rhode Island and Virginia to race 505s this weekend. 

Weather for the weekend was warm and sunny, however the breeze was not as reliable as is usually the case in late August on the lake.  On Saturday the RC got off the first two races in a shifty northwest wind.  Conveniently, between races the breeze decided to shift 60 degrees to the left for a west southwest third race.   Despite the shift to the left, the right typically paid for pressure, but there was often a starboard tack header as you approached the weather mark.  It ended up that overstanding the starboard tack layline proved to be a winning strategy as the pressure differential was more substantial than the angle.  Tom Kivney and John Ingles were on top of the shifts and lulls winning the first race, followed by Marie Gendron/Adam Gesing and Luke Strickland/Christian Voyer.  Race 2 saw sailors become more familiar with the conditions.  Paul Taylor and Sol Marini took the gun followed by Delfosse/Hull and the Huebner team, Amie and Ted.  Race 3 in the new breeze proved to also be a “go right” theme, but the middle and left at times looked tempting. The fleet was stretched out at the first mark. Delfosse/Hull were consistent to take the gun followed closely by Luke Strickland and Christian Voyer in second, and Paul Taylor and Sol Marini in third. 

Sunday looked weak from a forecast standpoint, and unfortunately the meteorologists were correct.  We waited until just after 12:00 before we heard the cancellation signal.  There was some vindication for this decision because the fleet of Sonars that had planned to race in the afternoon were also shut out.  Winning the event on a tie breaker was Duane Delfosse and Mike Hull.  Second went to Paul Taylor and Sol Marini who had speed and precision throughout the event.  Third went to Tom Kivney and John Ingles.  It should be noted different teams won each of the three races.

I have been following the progressive improvement in recent events (in both the US and Canada) of Luke Strickland and Christian Voyer.  They placed a solid fourth in a new boat that they just acquired from Jeff Boyd counting a 2, 3 and 6.  That 2 was nearly a 1, and on lake Sunapee anybody can score a 6!  They will be a force in the future!

Lake Sunapee Yacht Club found housing for all asked for it, and the contestants seemed to enjoy the scenic beauty of Lake Sunapee.   Make this event a priority next year!

Results:

[https://yachtscoring.com/event_results_cumulative.cfm?eID=16853](https://yachtscoring.com/event_results_cumulative.cfm?eID=16853)

![](content/legacy/lake-sunapee-yacht-club-invitational/IMG_20240825_125302942_HDR-scaled.jpg)

![](content/legacy/lake-sunapee-yacht-club-invitational/IMG_20240825_084920413_HDR-scaled.jpg)

![](content/legacy/lake-sunapee-yacht-club-invitational/IMG_20240825_125815900_HDR-scaled.jpg)$md$, $q$content/legacy/lake-sunapee-yacht-club-invitational/IMG_20240825_125302942_HDR-scaled.jpg$q$, null, $q$Content Elf$q$, '2024-08-26T23:19:00.000Z', $q$https://505.ca/lake-sunapee-yacht-club-invitational/$q$)
  on conflict (slug) do nothing;

insert into posts (slug, title, excerpt, body_md, cover_path, author_id, author_name, published_at, source_url) values
  ($q$2024-eastern-canadian-championships-report$q$, $q$2024 Eastern Canadian Championships Report$q$, $q$The 2024 Eastern Canadian Championships will be remembered for the high wind sailing conditions. Racing was cancelled after one race on Saturday, as the wind speed reached 30 knots. Three races…$q$, $md$The 2024 Eastern Canadian Championships will be remembered for the high wind sailing conditions. Racing was cancelled after one race on Saturday, as the wind speed reached 30 knots. Three races weresailed on Sunday in 15 to 23 knots of wind before the breeze built to the point that the RC sent sailors in. Twenty teams, including 15 sailors under 25 years old, participated in the event hosted at Kingston Yacht Club on August 10-11.

  
Ali Meller (who moved permanently to Kingston this year) sailing with Kyber Lovshin won the event placing 1 st in 3 of the 4 races series. Two USA teams place 2 nd and 3 rd , Duane Delfosse/Mike Hull in 2 ndand Thomas Kivney/Gordon Russell in 3 rd .  

During the awards ceremony, Ali told the story that when he started sailing the 505 back in the 70’s he was mentored by John Moss (Shona Moss-Lovshin’s father and Kyber’s grandfather) and now he was able to win this event with the help of his grand-child.  

The top youth sailor (Under 19 years old) was Sabina Bartlewska from Toronto, racing with her father Robert. The top female skipper was Debbie Ashby from Ottawa, who placed 5 th overall sailing with her husband Dave Adams. The Storer brothers from Ottawa both U19 sailors placed 13 th overall and 1 st youth team.

  
Jeff Boyd high light the effort and success of Shona Moss for the recruitment of younger sailors in the class. Jeff said that he had never been to a 505 regatta were parents ask him for advises.  
The Canadian Class would like to thank Jeff Boyd for the organization of the event, Bill Visser the Race committee chair who did a fantastic job with his RC team, the Kingston Yacht Club and its manager Tom Wilson for their hospitality.  

NB: Ali Meller (who is a Kingston Sail Loft (KSL) partner) was racing with a prototype KSL 505 Spinnaker. The spinnaker is a full triradial design with all panels arranged to line up warp threads with the loads radiating out from the corners. Kyber reported that it was very easy to fly.

![](content/legacy/2024-eastern-canadian-championships-report/East-Can-Chp-Winner-photo.jpeg)

Sailed: 4, Discards: 0, To count: 4, Entries: 20, Scoring system: Appendix A

| Rank | Sail Number | Yacht Club | Skipper | Crew | [R1](https://results.kingstonyachtclub.com/?r=2024/Regattas/505%20Eastern%20Canadians.htm#r1) | [R2](https://results.kingstonyachtclub.com/?r=2024/Regattas/505%20Eastern%20Canadians.htm#r2) | [R3](https://results.kingstonyachtclub.com/?r=2024/Regattas/505%20Eastern%20Canadians.htm#r3) | [R4](https://results.kingstonyachtclub.com/?r=2024/Regattas/505%20Eastern%20Canadians.htm#r4) | Total | Nett |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1st | 8841 | KYC | Ali Meller | Kyber Lovshin | 1.0 | 3.0 | 1.0 | 1.0 | 6.0 | 6.0 |
| 2nd | 8930 | LSYC | Duane Delfosse | Mike Hull | 4.0 | 2.0 | 3.0 | 2.0 | 11.0 | 11.0 |
| 3rd | USA 9005 | HYC | Thomas Kivney | Gordon Russell | 3.0 | 4.0 | 4.0 | 3.0 | 14.0 | 14.0 |
| 4th | CAN 8821 | KYC | Jeff Boyd | Martin ten Hove | 5.0 | 5.0 | 2.0 | 6.0 | 18.0 | 18.0 |
| 5th | 8696 | NSC | Deb Ashby | Dave Adams | 6.0 | 6.0 | 5.0 | 5.0 | 22.0 | 22.0 |
| 6th | 8987 | MBSC | Peter Scannell | Ted Huebner | 2.0 | 1.0 | 21.0 RET | 4.0 | 28.0 | 28.0 |
| 7th | 8587 | NSC | Paul Place | Alexander Tong | 8.0 | 7.0 | 7.0 | 9.0 | 31.0 | 31.0 |
| 8th | 8850 | OHCC | Douglas Watson | Alex Taylor | 9.0 | 9.0 | 6.0 | 13.0 | 37.0 | 37.0 |
| 9th | CAN 9028 | NSC/BYC | Malcolm MacGillivray | Devlin Lovshin | 21.0 RET | 11.0 | 9.0 | 7.0 | 48.0 | 48.0 |
| 10th | CAN 7606 | OHCC | Robert Bartlewski | Sabina Bartlewska | 10.0 | 8.0 | 21.0 RET | 11.0 | 50.0 | 50.0 |
| 11th | 920 | NSC | Marie Gendron | David Browne | 7.0 | 13.0 | 11.0 | 21.0 DNC | 52.0 | 52.0 |
| 12th | CAN 8442 | NSC | Thomas Adolph | Stephen Adolph | 21.0 DNF | 14.0 | 8.0 | 10.0 | 53.0 | 53.0 |
| 13th | 7773 | NSC | Thomas Storer | Nathaniel Storer | 21.0 DNF | 15.0 | 10.0 | 12.0 | 58.0 | 58.0 |
| 14th | 8753 | OHCC | Conor Morrison | Drake Morrison | 21.0 DNF | 17.0 | 14.0 | 8.0 | 60.0 | 60.0 |
| 15th | 9138 | OHCC | Marek Balinski | Steve Lovshin | 21.0 RET | 10.0 | 13.0 | 21.0 DNC | 65.0 | 65.0 |
| 16th | 8260 (and 005) | NSC | Joel Voyer | Siqi Zhang | 21.0 RET | 12.0 | 12.0 | 21.0 DNC | 66.0 | 66.0 |
| 17th | 138 | NSC | Luke Strickland | Christian Voyer | 11.0 | 16.0 | 21.0 RET | 21.0 DNC | 69.0 | 69.0 |
| 18th | CAN7605 | KYC | Luca Manning | Adam Gesing | 21.0 RET | 21.0 DNC | 15.0 | 21.0 RET | 78.0 | 78.0 |
| 19th | CAN 8951 | OHCC | Hannah Abush | Joshua Abush | 21.0 DNF | 21.0 DNC | 21.0 DNC | 21.0 DNC | 84.0 | 84.0 |
| 19th | 9186 | NSC | Shona Moss Lovshin | Evania Lovshin | 21.0 DNF | 21.0 DNC | 21.0 DNC | 21.0 DNC | 84.0 | 84.0 |

### R1

Start: Start 1, Finishes: Place

| Rank | Sail Number | Yacht Club | Skipper | Crew | Place | Points |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 8841 | KYC | Ali Meller | Kyber Lovshin | 1 | 1.0 |
| 2 | 8987 | MBSC | Peter Scannell | Ted Huebner | 2 | 2.0 |
| 3 | USA 9005 | HYC | Thomas Kivney | Gordon Russell | 3 | 3.0 |
| 4 | 8930 | LSYC | Duane Delfosse | Mike Hull | 4 | 4.0 |
| 5 | CAN 8821 | KYC | Jeff Boyd | Martin ten Hove | 5 | 5.0 |
| 6 | 8696 | NSC | Deb Ashby | Dave Adams | 6 | 6.0 |
| 7 | 920 | NSC | Marie Gendron | David Browne | 7 | 7.0 |
| 8 | 8587 | NSC | Paul Place | Alexander Tong | 8 | 8.0 |
| 9 | 8850 | OHCC | Douglas Watson | Alex Taylor | 9 | 9.0 |
| 10 | CAN 7606 | OHCC | Robert Bartlewski | Sabina Bartlewska | 10 | 10.0 |
| 11 | 138 | NSC | Luke Strickland | Christian Voyer | 11 | 11.0 |
| 12 | CAN 9028 | NSC/BYC | Malcolm MacGillivray | Devlin Lovshin | RET | 21.0 |
| 12 | CAN 8442 | NSC | Thomas Adolph | Stephen Adolph | DNF | 21.0 |
| 12 | 7773 | NSC | Thomas Storer | Nathaniel Storer | DNF | 21.0 |
| 12 | 8753 | OHCC | Conor Morrison | Drake Morrison | DNF | 21.0 |
| 12 | 9138 | OHCC | Marek Balinski | Steve Lovshin | RET | 21.0 |
| 12 | 8260 (and 005) | NSC | Joel Voyer | Siqi Zhang | RET | 21.0 |
| 12 | CAN7605 | KYC | Luca Manning | Adam Gesing | RET | 21.0 |
| 12 | CAN 8951 | OHCC | Hannah Abush | Joshua Abush | DNF | 21.0 |
| 12 | 9186 | NSC | Shona Moss Lovshin | Evania Lovshin | DNF | 21.0 |

### R2

Start: Start 1, Finishes: Place

| Rank | Sail Number | Yacht Club | Skipper | Crew | Place | Points |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 8987 | MBSC | Peter Scannell | Ted Huebner | 1 | 1.0 |
| 2 | 8930 | LSYC | Duane Delfosse | Mike Hull | 2 | 2.0 |
| 3 | 8841 | KYC | Ali Meller | Kyber Lovshin | 3 | 3.0 |
| 4 | USA 9005 | HYC | Thomas Kivney | Gordon Russell | 4 | 4.0 |
| 5 | CAN 8821 | KYC | Jeff Boyd | Martin ten Hove | 5 | 5.0 |
| 6 | 8696 | NSC | Deb Ashby | Dave Adams | 6 | 6.0 |
| 7 | 8587 | NSC | Paul Place | Alexander Tong | 7 | 7.0 |
| 8 | CAN 7606 | OHCC | Robert Bartlewski | Sabina Bartlewska | 8 | 8.0 |
| 9 | 8850 | OHCC | Douglas Watson | Alex Taylor | 9 | 9.0 |
| 10 | 9138 | OHCC | Marek Balinski | Steve Lovshin | 10 | 10.0 |
| 11 | CAN 9028 | NSC/BYC | Malcolm MacGillivray | Devlin Lovshin | 11 | 11.0 |
| 12 | 8260 (and 005) | NSC | Joel Voyer | Siqi Zhang | 12 | 12.0 |
| 13 | 920 | NSC | Marie Gendron | David Browne | 13 | 13.0 |
| 14 | CAN 8442 | NSC | Thomas Adolph | Stephen Adolph | 14 | 14.0 |
| 15 | 7773 | NSC | Thomas Storer | Nathaniel Storer | 15 | 15.0 |
| 16 | 138 | NSC | Luke Strickland | Christian Voyer | 16 | 16.0 |
| 17 | 8753 | OHCC | Conor Morrison | Drake Morrison | 17 | 17.0 |

### R3

Start: Start 1, Finishes: Place

| Rank | Sail Number | Yacht Club | Skipper | Crew | Place | Points |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 8841 | KYC | Ali Meller | Kyber Lovshin | 1 | 1.0 |
| 2 | CAN 8821 | KYC | Jeff Boyd | Martin ten Hove | 2 | 2.0 |
| 3 | 8930 | LSYC | Duane Delfosse | Mike Hull | 3 | 3.0 |
| 4 | USA 9005 | HYC | Thomas Kivney | Gordon Russell | 4 | 4.0 |
| 5 | 8696 | NSC | Deb Ashby | Dave Adams | 5 | 5.0 |
| 6 | 8850 | OHCC | Douglas Watson | Alex Taylor | 6 | 6.0 |
| 7 | 8587 | NSC | Paul Place | Alexander Tong | 7 | 7.0 |
| 8 | CAN 8442 | NSC | Thomas Adolph | Stephen Adolph | 8 | 8.0 |
| 9 | CAN 9028 | NSC/BYC | Malcolm MacGillivray | Devlin Lovshin | 9 | 9.0 |
| 10 | 7773 | NSC | Thomas Storer | Nathaniel Storer | 10 | 10.0 |
| 11 | 920 | NSC | Marie Gendron | David Browne | 11 | 11.0 |
| 12 | 8260 (and 005) | NSC | Joel Voyer | Siqi Zhang | 12 | 12.0 |
| 13 | 9138 | OHCC | Marek Balinski | Steve Lovshin | 13 | 13.0 |
| 14 | 8753 | OHCC | Conor Morrison | Drake Morrison | 14 | 14.0 |
| 15 | CAN7605 | KYC | Luca Manning | Adam Gesing | 15 | 15.0 |
| 16 | 8987 | MBSC | Peter Scannell | Ted Huebner | RET | 21.0 |
| 16 | CAN 7606 | OHCC | Robert Bartlewski | Sabina Bartlewska | RET | 21.0 |
| 16 | 138 | NSC | Luke Strickland | Christian Voyer | RET | 21.0 |

### R4

Start: Start 1, Finishes: Place

| Rank | Sail Number | Yacht Club | Skipper | Crew | Place | Points |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 8841 | KYC | Ali Meller | Kyber Lovshin | 1 | 1.0 |
| 2 | 8930 | LSYC | Duane Delfosse | Mike Hull | 2 | 2.0 |
| 3 | USA 9005 | HYC | Thomas Kivney | Gordon Russell | 3 | 3.0 |
| 4 | 8987 | MBSC | Peter Scannell | Ted Huebner | 4 | 4.0 |
| 5 | 8696 | NSC | Deb Ashby | Dave Adams | 5 | 5.0 |
| 6 | CAN 8821 | KYC | Jeff Boyd | Martin ten Hove | 6 | 6.0 |
| 7 | CAN 9028 | NSC/BYC | Malcolm MacGillivray | Devlin Lovshin | 7 | 7.0 |
| 8 | 8753 | OHCC | Conor Morrison | Drake Morrison | 8 | 8.0 |
| 9 | 8587 | NSC | Paul Place | Alexander Tong | 9 | 9.0 |
| 10 | CAN 8442 | NSC | Thomas Adolph | Stephen Adolph | 10 | 10.0 |
| 11 | CAN 7606 | OHCC | Robert Bartlewski | Sabina Bartlewska | 11 | 11.0 |
| 12 | 7773 | NSC | Thomas Storer | Nathaniel Storer | 12 | 12.0 |
| 13 | 8850 | OHCC | Douglas Watson | Alex Taylor | 13 | 13.0 |
| 14 | CAN7605 | KYC | Luca Manning | Adam Gesing | RET | 21.0 |

### Scoring codes used

| Code | Description | Points |
| --- | --- | --- |
| DNC | Did not come to the starting area | 21 |
| DNF | Started but did not finish | 21 |
| RET | Retired | 21 |$md$, $q$content/legacy/2024-eastern-canadian-championships-report/East-Can-Chp-Winner-photo.jpeg$q$, null, $q$Content Elf$q$, '2024-08-14T16:41:00.000Z', $q$https://505.ca/2024-eastern-canadian-championships-report/$q$)
  on conflict (slug) do nothing;

insert into posts (slug, title, excerpt, body_md, cover_path, author_id, author_name, published_at, source_url) values
  ($q$east-canadian-505-champions$q$, $q$PAST EAST CANADIAN 505 CHAMPIONS$q$, $q$1966 KC 1926 R. Scheider 1967 1970 US 3240 Chuck Angle 1971 KC 3338 David Court-Hampton, Phil Tillman 1972 KC 3338 David Court-Hampton, Phil Tillman 1973 KC 3339 Rick Hewitt, Colin Blandy 1974 KC…$q$, $md$1966 KC 1926 R. Scheider

1967 

1970 US 3240 Chuck Angle

1971 KC 3338 David Court-Hampton, Phil Tillman

1972 KC 3338 David Court-Hampton, Phil Tillman

1973 KC 3339 Rick Hewitt, Colin Blandy

1974 KC 4583 Rick Williamson, Malcom McHattie

1975 KC 4645 Peter Wood, Steve Potts

1976 KC 5905 Richard Storer, Phil Tillman

1977 KC 5606 Mike Geew, Richard Geew

1978 KC6068 Mike Agrell, Dave Jones

1979 KC6910 Simon & Hugh Lewis

1980 KC6910 Simon & Hugh Lewis

1981 KC6910 Simon & Hugh Lewis

1982 Peter Wood, Peney Easterbrook

1983 KC6910 Simon & Nick Lewis

1984 KC6910 Simon & Nick Lewis

1985 KC6910 Simon & Hugh Lewis

1986 Renka & Adam Gesing

1987 KC7354 Renka & Adam Gesing

1988 KC7354 Renka & Adam Gesing

1989 KC7354 Jeff Boyd & Ian Eskritt

1990 ? – may be not contested

1991 KC8011 Brian Farnand, Hugh Morrin

1992 Jeff Boyd, Mark Rutherford

1993 Jeff Boyd, Gord Crothers

1994 KC8264 Jeff Boyd, Martin Ten Hove

1995 KC8264 Jeff Boyd, Florence Boyd

1996 Not contested

1997 CAN8264 Jeff Boyd, Martin Ten Hove

1998 CAN8264 Jeff Boyd, Martin Ten Hove

1999 CAN8442 Hugh Morrin, Michael Hoffman

2000 CAN8264 Jeff Boyd, Peter Gifford

2001 CAN8264 Jeff Boyd, Florence Boyd

2002 CAN8264 Jeff Boyd, Martin Ten Hove

2003 Jeff Boyd, Danielle Boyd

2004 Jeff Boyd, Rachelle Boyd

2005 Jeff Boyd, Pat Ware

2006 Steve Adolph

2007 Jeff Boyd, Rachelle Boyd

2008 Jeff Boyd

2009 Jeff Boyd, Rachelle Boyd

2010 John Bryan, Ron Hughes

2011 Ian Torrie, Leith Shenstone

2012 Jeff Boyd

2013 Marg Hurley, Christian De Champlain

2014 Jeff Boyd

2015 Marg Hurley

2016 Marie Gendron, David Browne

2017 John Bryan, Ron Hughes

2018 Jeff Boyd, Martin Ten Hove

2019 – 2023 Not contested

2024 Ali Meller, Kyber Lovshin$md$, null, null, $q$Content Elf$q$, '2024-08-13T14:26:00.000Z', $q$https://505.ca/east-canadian-505-champions/$q$)
  on conflict (slug) do nothing;

insert into posts (slug, title, excerpt, body_md, cover_path, author_id, author_name, published_at, source_url) values
  ($q$40th-anniversary-newport-regatta-report$q$, $q$40th Anniversary Newport Regatta Report$q$, $q$On July 13-14 eleven 505s convened in Newport, Rhode Island for the 40thAnniversary Newport Regatta that also served as the New England Championship. Teams travelled from Ottawa, Toronto, Western New…$q$, $md$On July 13-14 eleven 505s convened in Newport, Rhode Island for the 40thAnniversary Newport Regatta that also served as the New England Championship.  Teams travelled from Ottawa, Toronto, Western New York and Florida to compete with a host of other classes including everything from 12 Meters to F-18 cats.  You know that when 12 Meters are involved, the quality and quantity of food is certainly improved!  Mount Gay Run was the primary sponsor, and so the Saturday party didn’t disappoint.

Weather for the weekend was not so stellar as we might have hoped with rain and thick fog keeping sailors shore side until noon on Saturday.  Eventually we got off two tricky races in SW breeze 5 to 12 knots after which the sun came out.  Peter Scannell and John Dunilea (aka “Irish”) sailed quite well to win the day with 4 points.  Following closely behind the Irish were Ethan Bixby/ Ted Huebner and Craig Thompson/Adam Wolnikowski both with 5, and Macy Nelson/Chris Brady with 6.   

Sunday looked to be set up for a classic thermal from the SW, but it took a little bit of time to push the morning northwest flow out of the way.  Racing got started a little late and three races were completed in 5 to 12 knots.     With line starts for the weekend, and a long line set for a large fleet of VX1, you had to gauge the distance to the line carefully.  Duane Delfosse/Mike Hull sailed consistently and won the day with 6 points followed by Craig/Adam and Luke Strictland/Christian Voyer each with 9.  With 5 races completed and no throw outs, Craig and Adam’s consistency won out with 14 points.  They retained possession of the Kivney Bowl for yet another year, much to Craig’s wife’s disappointment.   Second were Ethan/Chris with 15 followed by Delfosse/Hull and Peter/John tied with 17.  It should be noted that 5 different boats won the 5 races.

An underlying and extremely positive story for the weekend was how Luke Strictland and Christian Voyer upped their game throughout the event.  Before and after sailing each day, Christian and Luke were asking a ton of great questions, and through that effort they were able to figure out their issues.  Their series line of 7, 5, 5, 3,1 was not an accident, but specific and targeted improvement!  I think the final piece of their puzzle was the discovery that a couple of screws had backed out of the centerboard (beak to CB connection) causing the board not to gybe.  The whole fleet pulled together to help the young team.  Hats off the university students from Ottawa as they made a mark in Newport!!

A second happy story was the arrival of Will and Bill Platt with their vintage Lindsay.  Last year they hit a rock and tore off the transom.  This year they were all repaired and got around the course fine with big smiles!

https://yachtscoring.com/event_results_cumulative.cfm?eID=16615

We’ll post some pictures if we can find some.$md$, null, null, $q$Content Elf$q$, '2024-07-17T02:28:00.000Z', $q$https://505.ca/40th-anniversary-newport-regatta-report/$q$)
  on conflict (slug) do nothing;

insert into posts (slug, title, excerpt, body_md, cover_path, author_id, author_name, published_at, source_url) values
  ($q$who-are-these-guys$q$, $q$Who are these guys?$q$, $q$$q$, $md$![](content/legacy/who-are-these-guys/image.jpg)$md$, $q$content/legacy/who-are-these-guys/image.jpg$q$, null, $q$Content Elf$q$, '2024-07-10T21:02:00.000Z', $q$https://505.ca/who-are-these-guys/$q$)
  on conflict (slug) do nothing;

insert into posts (slug, title, excerpt, body_md, cover_path, author_id, author_name, published_at, source_url) values
  ($q$3rd-annual-eastern-north-american-training-regatta-kingston-ontario$q$, $q$3rd Annual Eastern North American Training Regatta- Kingston Ontario$q$, $q$Report from Dave Adams: There is no question about it, travelling and participating in regattas is key to a successful 505 career. There is no substitute but sometime you just want to try stuff out…$q$, $md$![](content/legacy/3rd-annual-eastern-north-american-training-regatta-kingston-ontario/img_0514.jpg)

Report from Dave Adams:

There is no question about it, travelling and participating in regattas is key to a successful 505 career. There is no substitute but sometime you just want to try stuff out in a “sorta” race environment and that is where a training regatta shines.

Every year we gather in Kingston to do just that. It is a weekend of drills, practise starts and long on-shore debriefs. They are majic!

A big thank you to the Boyd family, Steve Yates on power boat, Ali Meller coaching and Renka Gesing and Marie Gendron for organizing. Also a big shout out to the Canadian 505 Class Association for subsidizing the costs. This is an investment that pays off because we had two new boats show up!

Report From Renka Gesing:

The training event at the Kingston Yacht Club was an unqualified success — a good deal for participants, great coaching and great training for all the different levels of sailing experience, a pizza dinner arranged by Florence Boyd, and wonderful sailing conditions.

Clinic fees were a good deal thanks to the Class subsidy that covered rental of the coach boat and gas. The fees were $40 for the “older” folks, and $30 for those under 25. Out of the 16 participants, almost half were in the younger group. 

The youngest sailor was 15-year-old Luca Manning, who skipped for his grandfather, Adam Gesing. He was thrilled with the experience: “As an inexperienced sailor, this weekend was a very enriching and valuable experience. I learned so much about everything that has to do with sailing, from tactics to boat handling. There wasn’t a negative thing that I can say about it, except for it not being long enough. Another great value of this masterclass has nothing to do with sailing directly. I got to meet so many new people with great stories and experiences to share. The 505 community is truly an amazing thing that I am very glad to be a part of.”

The youngest combined crew were teenagers Evania Lovshin and Cameron Laing. Then there were the parent/son or daughter crews. It was great to see two new boats from Toronto’s OHCC. We welcome to the Class Hannah Abush and her father Joshua, and Drake Morrison and his father Conor. Another father/son team was Steve Adolph and Tommy Adolph. Yet another young newcomer to the class was Yunus Akcor, who crewed for Douglas Watson.

There was some representation from wife/husband teams: Deb Ashby with Dave Adams, and Shona Moss with Steve Lovshin.

Coaching was also a family affair. Jeff Boyd and his daughter Danielle joined Ali Meller to head up the sail training. The mornings were spent with boat setup, the afternoon sailing multiple shorter races. The three jumped in and out of the coach boat, driven by Steve Yates, to share their sailing prowess.

I sadly remained on shore but was happy to see such a successful event.$md$, $q$content/legacy/3rd-annual-eastern-north-american-training-regatta-kingston-ontario/img_0514.jpg$q$, null, $q$Content Elf$q$, '2024-07-08T21:49:00.000Z', $q$https://505.ca/3rd-annual-eastern-north-american-training-regatta-kingston-ontario/$q$)
  on conflict (slug) do nothing;

insert into posts (slug, title, excerpt, body_md, cover_path, author_id, author_name, published_at, source_url) values
  ($q$happy-birthday-john-moss-85-years-young$q$, $q$Happy Birthday – John Moss 85 Years Young$q$, $q$An early adopter and pioneer of 505 sailing in Canada. His passion for the class has been passed down through two generations. A fleet builder, to say the least.$q$, $md$An early adopter and pioneer of 505 sailing in Canada. His passion for the class has been passed down through two generations. A fleet builder, to say the least.

![](content/legacy/happy-birthday-john-moss-85-years-young/IMG_8159-scaled.jpg)$md$, $q$content/legacy/happy-birthday-john-moss-85-years-young/IMG_8159-scaled.jpg$q$, null, $q$Content Elf$q$, '2024-07-04T16:39:00.000Z', $q$https://505.ca/happy-birthday-john-moss-85-years-young/$q$)
  on conflict (slug) do nothing;

insert into posts (slug, title, excerpt, body_md, cover_path, author_id, author_name, published_at, source_url) values
  ($q$gear-review$q$, $q$Gear Review$q$, $q$Great gloves. Cheap, durable and comfortable.$q$, $md$Great gloves. Cheap, durable and comfortable.

![](content/legacy/gear-review/img_8168-1.jpg)$md$, $q$content/legacy/gear-review/img_8168-1.jpg$q$, null, $q$Content Elf$q$, '2024-07-03T14:43:00.000Z', $q$https://505.ca/gear-review/$q$)
  on conflict (slug) do nothing;

insert into posts (slug, title, excerpt, body_md, cover_path, author_id, author_name, published_at, source_url) values
  ($q$report-on-the-espoir-camp$q$, $q$Report on the Espoir Camp$q$, $q$Twelve sailors from 15 to 30+ years old took part in this year Espoir camp on Sunday June 30 at NSC. This year, all participants were members of NSC. They were part of the club’s youth 420 racing…$q$, $md$Twelve sailors from 15 to 30+ years old took part in this year Espoir camp on Sunday June 30 at NSC. This year, all participants were members of NSC. They were part of the club’s youth 420 racing team or racers in the J22 or Shark classes.

The wind was very strong, 15kn with some gusts at 25kn, so three experience 505 skippers, Shona Moss, Luke Strickland and Evania Lovshin took their 505 out to give rides to the participants.  The Storer’s brother took their 505 out by themselves and they did great.  We had two coach boats on the water at all time for safety and to facilitate the exchange of sailors taking rides.

After a session to go over the 505 rig, four 505 were rigged and set to go sailing in windy conditions. Our three experienced skippers took off with three participants, along with the Storer brothers. The rest of the participants went out in in the coach boats. 

Everyone enjoyed trapezing fully extended and blasting around with the spinnaker. It was terrific to see the participants get back in the zodiac after their ride with their eyes wide open and big smile on their face.  In the debriefing session one participant comment “sailing a 420 is like driving a Mustang but sailing a 505 is like driving a Ferrari”.

We now have a large group of sailors keen to race on Wednesday nights and at other occasions. 

Thank you to the NSC for letting the fleet use their coach boats, to Shona, Luke and Evania for taking the sailors out and to Steve Lovshin and Marie Gendron for operating the coach boats.

![](content/legacy/report-on-the-espoir-camp/thumbnail.jpg)$md$, $q$content/legacy/report-on-the-espoir-camp/thumbnail.jpg$q$, null, $q$Content Elf$q$, '2024-07-03T02:31:00.000Z', $q$https://505.ca/report-on-the-espoir-camp/$q$)
  on conflict (slug) do nothing;

insert into posts (slug, title, excerpt, body_md, cover_path, author_id, author_name, published_at, source_url) values
  ($q$old-505-footage$q$, $q$Old 505 Footage$q$, $q$For an excellent website documenting old footage of past regattas, look no further than: https://www.sail-world.com/news/274169/The-oldest-footage-of-505-racing$q$, $md$For an excellent website documenting old footage of past regattas, look no further than:

[https://www.sail-world.com/news/274169/The-oldest-footage-of-505-racing](https://www.sail-world.com/news/274169/The-oldest-footage-of-505-racing)$md$, null, null, $q$Content Elf$q$, '2024-06-29T16:19:00.000Z', $q$https://505.ca/old-505-footage/$q$)
  on conflict (slug) do nothing;

insert into posts (slug, title, excerpt, body_md, cover_path, author_id, author_name, published_at, source_url) values
  ($q$nepean-one-design-regatta-report$q$, $q$Nepean One Design – Regatta Report$q$, $q$Record participation at NOD 2024 NOD 2024 saw a record registration of 16 teams including 14 U25 sailors form USA, Toronto and the Ottawa areas. Racing was cancelled on Saturday has the wind did not…$q$, $md$Record participation at NOD 2024 NOD 2024 saw a record registration of 16 teams including 14 U25 sailors form USA, Toronto and the Ottawa areas.

Racing was cancelled on Saturday has the wind did not show up but Ethan Bixby was very generous of his time, giving instructions on different aspects of rigging, sail shape and sailing the 505. His boat was literally surround by the young and the older 505 sailors all day, curious to learn from this experience sailor and sail maker.

  
Three races were run on Sunday in wind ranging from 8 to 15 kn. Racing was very close with seconds separating the top boats at the end of all races.

  
Ethan sailing with Cameron Laing (Youth sailor on BYC Laser Racing Team) placed 1 st overall. Debbie Ashby and Dave Adams were second and Christian Voyer and Luke Strickland (U25 team from NSC) placed 3 rd . Only 1pt separate Ethan and Debbie teams and there was also 1pt between Debbie and Christian teams.

  
The fleet wants to thank Shona Weldon (8610) and Steve Lovshin (8468) for lending their boat to youth teams. The Fleet boat (was also raced by a youth team.

### 505 Fleet

Sailed: 3, Discards: 0, To count: 3, Entries: 16, Scoring system:

| Rank | Fleet | Main sail number | Boat name | Nett | Total | [062301](https://nsc.ca/nsc_racing/nod/results/nod-2024-results-bravo-charlie.htm#r5_505)  
  | [062302](https://nsc.ca/nsc_racing/nod/results/nod-2024-results-bravo-charlie.htm#r6_505)  
  | [062303](https://nsc.ca/nsc_racing/nod/results/nod-2024-results-bravo-charlie.htm#r7_505)  
  | Club | Skipper name | Crew 1 name |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1st | 505 | USA 8856 | Science Project | 6.0 | 6.0 | 1.0 | 1.0 | 4.0 | Other | Ethan Bixby | Cameron Laing |
| 2nd | 505 | 8696 | Loose Unit | 7.0 | 7.0 | 2.0 | 3.0 | 2.0 | Nepean SC | Debbie Ashby | Dave Adams |
| 3rd | 505 | 138 | Gowabunga | 8.0 | 8.0 | 3.0 | 2.0 | 3.0 | Nepean SC | Christian Voyer | Luke Strickland |
| 4th | 505 | 8735 | Spaghetti Factory | 12.0 | 12.0 | 4.0 | 7.0 | 1.0 | Nepean SC | Brent Beninger | Alex Taylor |
| 5th | 505 | 8442 | MWP | 18.0 | 18.0 | 5.0 | 8.0 | 5.0 | Nepean SC | Thomas Adolf | Steven Adolf |
| 6th | 505 | 8587 | The Pink Panther Strikes Again | 19.0 | 19.0 | 7.0 | 6.0 | 6.0 | Nepean SC | Paul Place | Rae-Anne Norwood |
| 7th | 505 | 920 | Mistery | 27.0 | 27.0 | 6.0 | 4.0 | 17.0 DNS | Nepean SC | Marie Gendron | David Browne |
| 8th | 505 | 8753 | Road Trip | 29.0 | 29.0 | 11.0 | 11.0 | 7.0 | Other | Conor Morrison | Drake Morrison |
| 9th | 505 | 8468 | Double Dragon | 30.0 | 30.0 | 17.0 DNC | 5.0 | 8.0 | Britannia YC | Malcolm MacGillivray | Jonathon Tremblay |
| 10th | 505 | CAN7605 |   | 32.0 | 32.0 | 9.0 | 14.0 | 9.0 | Nepean SC | Andrew Gesing | Adam Gesing |
| 11th | 505 | 8610 | Plane Chaos | 34.0 | 34.0 | 8.0 | 9.0 | 17.0 RET | Nepean SC | Joel Voyer | Siqi Zhang |
| 12th | 505 | 8645 | Green with Envy | 36.0 | 36.0 | 10.0 | 15.0 | 11.0 | Nepean SC | Marg Hurley | Rob Voyer |
| 13th | 505 | USA7773 | Nattom Bomb | 36.0 | 36.0 | 13.0 | 13.0 | 10.0 | Nepean SC | Thomas Storer | Nathaniel Storer |
| 14th | 505 | USA 005 |   | 38.0 | 38.0 | 14.0 | 12.0 | 12.0 | Britannia YC | Brodie Sorenson | Liam Downes |
| 15th | 505 | 6910 | Toil and Trouble | 39.0 | 39.0 | 12.0 | 10.0 | 17.0 DNC | Nepean SC | Chris Edwards | John Bryant |
| 16th | 505 | 8410 | Bandersnatch | 51.0 | 51.0 | 17.0 DNC | 17.0 DNC | 17.0 DNC | Nepean SC | Clarissa Bush | Chris Gillies |$md$, null, null, $q$Content Elf$q$, '2024-06-27T18:17:00.000Z', $q$https://505.ca/nepean-one-design-regatta-report/$q$)
  on conflict (slug) do nothing;

insert into posts (slug, title, excerpt, body_md, cover_path, author_id, author_name, published_at, source_url) values
  ($q$2-generations-of-the-moss-family$q$, $q$2 Generations of the Moss Family$q$, $q$$q$, $md$![](content/legacy/2-generations-of-the-moss-family/IMG_8161-2-scaled.jpg)$md$, $q$content/legacy/2-generations-of-the-moss-family/IMG_8161-2-scaled.jpg$q$, null, $q$Content Elf$q$, '2024-06-27T15:47:00.000Z', $q$https://505.ca/2-generations-of-the-moss-family/$q$)
  on conflict (slug) do nothing;

insert into posts (slug, title, excerpt, body_md, cover_path, author_id, author_name, published_at, source_url) values
  ($q$test-video$q$, $q$Taste of Rabbit Starts$q$, $q$$q$, $md$[https://www.youtube.com/embed/mUCVcF9MHmk?feature=oembed](https://www.youtube.com/embed/mUCVcF9MHmk?feature=oembed)$md$, null, null, $q$DaveAdams$q$, '2024-06-26T16:45:00.000Z', $q$https://505.ca/test-video/$q$)
  on conflict (slug) do nothing;

insert into posts (slug, title, excerpt, body_md, cover_path, author_id, author_name, published_at, source_url) values
  ($q$the-state-of-505-sailing-in-canada$q$, $q$The State of 505 Sailing in Canada$q$, $q$Things are alive and well in the great white north. Picture taken from this past weekend’s Nepean One Design (NOD) regatta in Ottawa Ontario hosted by Nepean Sailing Club. Please note all the young…$q$, $md$Things are alive and well in the great white north. Picture taken from this past weekend’s Nepean One Design (NOD) regatta in Ottawa Ontario hosted by Nepean Sailing Club. Please note all the young faces representing the next generation of 505 sailors!

Sure we got shut out of wind on Saturday but the weather changed for Sunday and it certainly made up for it. Everyone went home tired and satisfied.

Hats off to the RC for reading the weather correctly and sending us out in no wind because when the first gun went off, so did the wind begin to fill in and with vengeance!

![](content/legacy/the-state-of-505-sailing-in-canada/IMG_3498-scaled.jpeg)$md$, $q$content/legacy/the-state-of-505-sailing-in-canada/IMG_3498-scaled.jpeg$q$, null, $q$DaveAdams$q$, '2024-06-24T19:21:00.000Z', $q$https://505.ca/the-state-of-505-sailing-in-canada/$q$)
  on conflict (slug) do nothing;

insert into posts (slug, title, excerpt, body_md, cover_path, author_id, author_name, published_at, source_url) values
  ($q$highlights-from-the-2023-agm$q$, $q$Highlights from the 2023 AGM$q$, $q$Fleet News for 2024 In the upcoming season, Kingston 5O5s will participate in the weekly Wednesday night dinghy races at KYC, providing a prime opportunity to promote the class. Additionally, a demo…$q$, $md$## Fleet News for 2024

In the upcoming season, Kingston 5O5s will participate in the weekly Wednesday night dinghy races at KYC, providing a prime opportunity to promote the class. Additionally, a demo day is in the works, tentatively scheduled for the Friday preceding the 5O5 Training Weekend on July 6-7. Kingston Sail Loft’s new owners, Ali Meller, Steve Yates, and Sue Fraser, are committed to focusing on sail repairs while also considering the production of new sails.

The Vancouver Fleet is set to host the Canadian Championships, with the date and location yet to be confirmed, possibly coinciding with the Kitsilano Invitational on July 6-7.

## Treasurer’s Report

The Association’s revenues in 2023 amounted to $950, a notable increase from the $880 generated in 2022. This rise can be attributed to a larger membership, with 30 members contributing to the association’s funds. The primary sources of income are annual membership dues, occasional donations, and surplus net revenues from sponsored events.

Expenses in 2023 totaled $637, a decrease from $1,067 in 2022, primarily due to reduced funding requests for major regattas and seminars. Anticipating increased funding needs in 2024, the report emphasizes the association’s commitment to financial transparency.

## Secretary’s Report

Membership renewal emails for 2024 were sent to 40 sailors on January 8, with 16 members already renewing, including 8 opting for a two-year renewal. The report encourages all members to renew promptly, highlighting the requirement for current membership to participate in upcoming events. Notably, the association now offers free full membership to sailors aged 25 and under, excluding those eligible for family membership./

## President’s Report

The 2023 season showcased a vibrant calendar of racing, starting with the Midwinters in Florida and culminating in the World Championship in San Francisco. The 505 Canadians in Kingston at Portsmouth Olympic Harbors drew 19 boats from Canada and the U.S., marking a successful event. Special congratulations to Jeff Boyd and Martin ten Hove for their standout performance.

Other notable events included the East Coast Championship in Sakonnet, RI, with 11 Canadian teams participating, and the World Championship in San Francisco, where six Canadian teams competed. The report acknowledges the strong Canadian representation at these prestigious events.

## Additional Highlights of the 2023 Season

## Midwinters

Notable performances by Robert Bartlewski, Sabina Bartlewska, Bruce Clifford, Ali Meller, Steve and Shona Lovshin.

## Canadian Championships CORK

19 boats, including 14 Canadians. Top Canadians: Jeff Boyd and Martin ten Hove.

## East Coast Championships, Little Compton, RI

26 boats, 11 Canadian teams. Top Canadians: Robert Bartlewski & Andrew Gesing.

## Worlds, San Francisco, CA

Six Canadian Teams participated, with Bob Tennant and Steve Bourdow just missing the top 10, coming in 11th.

## Canadian Officers/Directors

All current officers/directors remain in office, with Treasurer Cynthia Des Brisay set to step down next year. The class is actively seeking a new Treasurer, and interested members are encouraged to contact Cynthia or Paul Place. Cynthia plans to mentor the new Treasurer during 2024.$md$, null, null, $q$Evan Jennings$q$, '2024-03-06T04:41:00.000Z', $q$https://505.ca/highlights-from-the-2023-agm/$q$)
  on conflict (slug) do nothing;

insert into posts (slug, title, excerpt, body_md, cover_path, author_id, author_name, published_at, source_url) values
  ($q$new-ownership-sets-sail-kingston-sail-loft-welcomes-ali-meller-steve-yates-and-sue-fraser$q$, $q$New Ownership Sets Sail: Kingston Sail Loft continues under Ali Meller, Steve Yates, and Sue Fraser$q$, $q$Ali Meller, Steve Yates, and Sue Fraser have taken the helm as the new owners and operators of Kingston Sail Loft (KSL). Their focus is on sail repairs, but they’re not limiting themselves to only…$q$, $md$Ali Meller, Steve Yates, and Sue Fraser have taken the helm as the new owners and operators of Kingston Sail Loft (KSL). Their focus is on sail repairs, but they’re not limiting themselves to only sail repairs.

KSL’s digital presence will reflect the latest developments. Keep an eye out for updates on the [website](https://kingstonsailloft.ca/about-2/) and [Facebook page](https://www.facebook.com/www.kingstonsailloft.ca), where the dynamic trio will showcase their commitment to the sailing community.

Expressing gratitude, Ali, Steve, and Sue acknowledge the invaluable support received from KSL’s founder and late owner, John Clark. They also extend their appreciation to his daughters for their assistance in facilitating the transition. Friends within the industry have been instrumental, providing advice, support, and encouragement as the new owners embarked on this journey.

Ali brings some sailmaking experience, having worked at Storer Sails in Barrie, Ontario, many years ago during a summer job. Despite his past exposure, he humbly acknowledges that there is much to learn about sail repair, sail making, and business operations.

Kingston Sail Loft is now officially open for business at its new location, 774 Baker Crescent, Kingston, ON K7M 6P6. Whether you’re a seasoned sailor or a curious newcomer, feel free to drop by and discover the latest happenings at KSL.$md$, null, null, $q$Evan Jennings$q$, '2024-02-11T20:44:00.000Z', $q$https://505.ca/new-ownership-sets-sail-kingston-sail-loft-welcomes-ali-meller-steve-yates-and-sue-fraser/$q$)
  on conflict (slug) do nothing;

insert into posts (slug, title, excerpt, body_md, cover_path, author_id, author_name, published_at, source_url) values
  ($q$fleet-4-505-report-on-year-one$q$, $q$Fleet 4 505, report on year one$q$, $q$This spring the Nepean Sailing Club (NSC) supported the Ottawa 505 Fleet in purchasing a 505 to promote fleet building and encourage participation in the class. The boat maintenance, sailors’…$q$, $md$This spring the Nepean Sailing Club (NSC) supported the Ottawa 505 Fleet in purchasing a 505 to promote fleet building and encourage participation in the class. The boat maintenance, sailors’ selection and mentorship were managed by a team of three 505 sailors: Paul Place, Shona Moss and Marie Gendron. Following are the program highlights:

-   Quick statistics: 
    
    -   The boat was sailed by over 15 individuals (several repeat users); 
    
    -   Used at four regattas and two training clinic’s.
    
    -   Sailed at 7 Wednesday evening dinghy racing nights at NSC;
    
    -   Several practice outings by users of the fleet boat throughout the summer.

-   One of the objectives at the start of the season was to see the boat sailed at both NSC regattas. We had two different teams sail both the Nepean One Design and Nepean FANFARE Regatta. Notably, the team that sailed at FANFARE had several strong finishes. The boat was also used at out-of-town events during the fleet’s annual clinic at the Kingston Yacht Club, the 505 Canadians at CORK and at the 505 East Coast Championships in Sakonnet, Rhode Island. One of the highlights was that the fleet boat provided an opportunity for two former NSC sailing school instructors to experience the 505 fleet throughout the summer. They decided to participate in the 505 East Coast Championships and were able to borrow the boat to sail at this event. 

-   The Fleet boat was used at the annual 505 Espoir Camp held in late September. The Espoir Camp is an annual clinic organized by the fleet to provide an opportunity for new and young sailors to try the class. Participants are usually sailors from the local 420 and ILCA youth race teams. Boats are lent to the participants for the day by members of the fleet. This year the camp had 13 participants and 6 boats.

-   Structured and unstructured mentorship was provided to those using the boat at regattas by 505 fleet members. This was often done by pairing the new sailor with a more experienced crew or driver with strong experience in the 505 along with on land debriefing after races. 

-   The team feels as though it has provided an opportunity that did not previously exist for experienced sailors to test the boat. It has generated more interest in the class mainly from youth sailors in the Britannia Yacht Club and NSC dinghy programs along with other dinghy sailors at NSC. The fleet remains the most active and competitive dinghy fleet at NSC. We had one new boat join the fleet this year and another one is set to join next year (currently 14 boats in the NSC dinghy yard). The fleet boat contributes to this activity and growth in the fleet. 

-   The 505 Fleet Boat team is looking forward to continuing the program next year and building on the success from this year while taking stock of lessons learned.     

![](content/legacy/fleet-4-505-report-on-year-one/Red-boat-IMG_1661.png)$md$, $q$content/legacy/fleet-4-505-report-on-year-one/Red-boat-IMG_1661.png$q$, null, $q$PaulPlace$q$, '2023-09-25T07:33:00.000Z', $q$https://505.ca/fleet-4-505-report-on-year-one/$q$)
  on conflict (slug) do nothing;

insert into posts (slug, title, excerpt, body_md, cover_path, author_id, author_name, published_at, source_url) values
  ($q$505-east-coast-championship$q$, $q$505 East Coast Championship$q$, $q$A fleet of twenty-six 505s convened in the picturesque coastal town of Little Compton, Rhode Island for the highly anticipated 2023 East Coast Championship, spanning from August 25th to the 27th. Set…$q$, $md$A fleet of twenty-six 505s convened in the picturesque coastal town of Little Compton, Rhode Island for the highly anticipated 2023 East Coast Championship, spanning from August 25th to the 27th. Set against the stunning backdrop of Sakonnet Point, this venue provided direct access to the ocean, offering participants breathtaking vistas and thrilling ocean rollers.

![Gendron/Browne](content/legacy/505-east-coast-championship/DSD_0179-scaled.jpg)

Gendron/Browne

![David Minloff/Phil Doucet](content/legacy/505-east-coast-championship/DavidPhil-scaled.jpg)

David Minloff/Phil Doucet

![Luke Stirckland/Christian Voyer](content/legacy/505-east-coast-championship/ChrisLuke-scaled.jpg)

Luke Stirckland/Christian Voyer

![](content/legacy/505-east-coast-championship/PlaceShona-scaled.jpg)

Alex Tong / Paul Place and Shona Moss / Steve Lovshin

Competitors journeyed from far and wide to partake in this exciting event, with sailors arriving from as far away as Toronto, North Carolina, and even sunny California. Notably, a robust contingent of 11 teams made the journey from Canada.

Here’s a list of the participating Canadians, representing three fleets:

**Toronto Fleet:**

-   Robert Bartlewski and Andrew Gesing (Andrew hails from Ottawa)
-   Douglas Watson and Yunus Akcor
-   Bruce Clifford and Simon Van Wonderen
-   Marek Balinski, who teamed up with a young American sailor

**Kingston Fleet:**

-   Jeff Boyd and Martin ten Hove
-   Ali Meller and Russell Miller (Russell represents the US)

**Ottawa Fleet:**

-   Shona Moss and Steve Lovshin
-   Christian Voyer and Luke Stirckland
-   Paul Place and Alex Tong (Alex hails from the US)
-   David Mincoff and Phil Doucet, who sailed a Fleet 4 boat
-   Marie Gendron and David Browne

The regatta spanned three days, but the first day proved challenging due to strong winds ranging from 25 to 30 knots and sizable waves. While some teams ventured out, it was collectively decided that the conditions were too extreme for racing.

The second day brought a shift in the weather, with light southeast winds and lingering rolling waves and chop. Ted Heubner and Aiden Naughten from the USA got off to a strong start, securing two first-place finishes. Remarkably, this was Aiden’s first 505 racing experience. The Toronto/Ottawa duo of Robert Bartlewski and Adam Gesing were solidly in second with two third-place finishes. Craig Thompson and Adam Wolnikowski from the USA rounded out the top three with scores of 2 and 5, demonstrating excellent speed on the water. Jeff Boyd and Martin Ten Hove from Kingston were in fourth with a 7th and a second place, despite the difficult sailing conditions.

Consistency became paramount, a challenging feat given the shifting winds and pressure variations. Sunday ushered in a refreshing northeast breeze, characterized by shifts but initially full trapezing. Four races were completed, with the first three conducted under wire-run conditions and the last featuring slightly less wind. Thompson and Wolnikowski found their rhythm on Sunday, tallying scores of (18), 1, 4, 3, which, when added to their 2nd and 5th from Saturday, led to a net score of 15, catapulting them into the lead (with a throw-out provision).

Duane Delfosse and Mike Hull from the USA scored (14), 5, 6, 2 on Sunday, which, combined with their 5th and 6th-place finishes from Saturday, resulted in a score of 24, gaining them second place. Henry Amthor and Chris Pfrang, also from the USA, showcased consistent improvement over the two days, earning (14), 9, 12, 4, 2, 4, and ultimately claiming third place with 31 points. Impressively, five different teams notched victories in individual races.

Among the Canadian teams, Robert Bartlewski and Andrew Gesing placed highest, finishing in 7th place, followed by Jeff Boyd and Martin ten Hove in 8th. A special mention goes to Ali Meller and Russell Miller, who mounted a strong comeback on Sunday with 3rd and 1st-place finishes in races 4 and 5 but regrettably had to return to shore before the last race of the day following a collision with another boat (for which they were not at fault).

Kudos to Craig Thompson and Adam Wolnikowski from the USA for their outstanding performance in this championship, which served as an excellent warm-up for the upcoming Worlds. We extend our immense gratitude to John Ingalls for his meticulous organization of the regatta, PRO Cushing Anderson, and the numerous volunteers, especially the generous housing hosts. John’s efforts were instrumental in accommodating over 20 people, including most of the Canadian sailors, in homes in Little Compton, a remarkable achievement.

For detailed results, please visit [this link](https://theclubspot.com/regatta/LTLvdS0LKV/results).

Marie Gendron with a report from Duane Delfosse$md$, $q$content/legacy/505-east-coast-championship/DSD_0179-scaled.jpg$q$, null, $q$Marie Gendron$q$, '2023-09-07T04:13:00.000Z', $q$https://505.ca/505-east-coast-championship/$q$)
  on conflict (slug) do nothing;

insert into posts (slug, title, excerpt, body_md, cover_path, author_id, author_name, published_at, source_url) values
  ($q$kingston-2023-canadian-5o5-championships$q$, $q$Kingston 2023 Canadian 5O5 Championships$q$, $q$Regatta report courtesy of Peter Scannell, emeritus chair of sailing instruction studies at 505 University. The 2023 Canadian Championships was held on July 22-23rd as part of the CORK skiff week in…$q$, $md$_Regatta report courtesy of Peter Scannell, emeritus chair of sailing instruction studies at 505 University._  

The 2023 Canadian Championships was held on July 22-23rd  as part of the CORK skiff week in Kingston, Ontario.  Fourteen Canadian entries were joined by five visiting US boats, making a fine turnout of 19 boats.   Forecast was uncertain, with light winds expected for both days. 

Saturday started out with about 10kts from the NW with large gusts and lulls across the course.  For race 1, logic suggested going left to avoid the shadow of the land, and for a while it worked, with Tom Kivney and Gordon Russell looking like early leaders.  However it was the rabbit, Jeff Boyd and Martin ten Hove who continued right and found a large right hander with pressure to lead into the first mark.   

Downwind, there was a mix of wiring and sitting.  Peter Scannell and John Dunlea elected to gybe-set and were rewarded with good pressure to allow them to wire and gain about 8 places.  The remainder of the race was all about finding the pressure, with lots of opportunities for big gains.  Jeff and Martin held on for the win, with Tom/Gordon second and Peter/John crossing the line in third.  

In Race 2, Scannell/Dunlea took control at the midway point and led the fleet home ahead of John Ingalls and stand-in helm Alex Bowdler, with Dave Kirkpatrick and Sol Marini in third and Jeff and Martin fourth.  At this point, Scannell/Dunlea realized it would have paid to have read the sailing instructions, when they realized they had failed to finish correctly for both of the opening races.  Going back around, they managed to salvage a 7th by refinishing race 2.          

Bowdler/Ingalls were starting to gel and won race 3 from Kirkpatrick/Marini with Scannell/Dunlea in third. 

Race 4 went to 2021 Canadian Champ Robert Bartlewski sailing with Andrew Gesing who succeeded in sniffing out shifts and pressure to hold on to win over Scannell/Dunlea with Shona Weldon and Michael Wonnacott in third. 

 Day 2’s forecast promised more wind with a typical SW Kingston breeze that would build if the sun stayed out.  

Race 5 was light, with Scannell/Dunlea chasing Ingalls/Bowdler around the course before stealing the lead on the last run to finish ahead by a boatlength.  Bartlewski/Gesing were third with Kirkpatrick/Marini in fourth.  

Race 6 was in similar conditions with Scannell/Dunlea leading from the first mark to the finish.  Behind them, 5 or 6 boats converged at the finish to all cross the line within seconds of each other.  Ali Meller and Steve Lovshin grabbed the second spot with Duane Delfosse and Mike Hull in third. 

The legendary Kingston thermal finally started to build by Race 7 and Kirkpatrick/Marini took the win in great wire-running conditions ahead of Ingalls/Bowdler with Kivney/Russell in third. 

Race 8 was a carbon-copy for 1st and 2nd places, with Delfosse/Hull grabbing third place. 

Overall, that left John Ingalls and newcomer Alex Bowdler in first place, one point ahead of Dave Kirkpatrick and Sol Marini.  Peter Scannell and John Dunlea salvaged third place overall by sailing the last race without a tiller extension, having used up their discard with Saturdays finish-line antics. 

Best placed Canadian boat was Jeff Boyd and Martin ten Hove in 4th place.    

![](content/legacy/kingston-2023-canadian-5o5-championships/IMG_20230723_162815331_HDR-scaled.jpg)

Special thanks to the local Kingston fleet who housed many of the visitors. 

_CAN notes: Second Canadian team and 5__th_ _overall were Robert Bartleski/Andrew Gesing (only 1pt behind Boyd/ten Hove) and 3__rd_ _Canadian and 8__th_ _overall Shona Moss Lovshin/David Mincoff who were sailing Marek’s boat.  Special mention to Ali Meller/Steve Lovshin who lost their rake/tension system on Saturday. They spent the day onshore rebuilding the system. They got back on the water Sunday to finish 5__th__, 2__nd__, 8__th__, then RET due to another boat failure, this time to their spi pole system._  

_Thank you to all CORK volunteers for hosting the event. (–Marie Gendron)_ 

_Regatta results:_ [Sailwave results for 2023 CORK 505 Canadian Championships at CORK/Sail Kingston 2023](https://cork.org/past-results/results2023/SKIFFS/results.html)$md$, $q$content/legacy/kingston-2023-canadian-5o5-championships/IMG_20230723_162815331_HDR-scaled.jpg$q$, null, $q$Marie Gendron$q$, '2023-07-28T18:27:00.000Z', $q$https://505.ca/kingston-2023-canadian-5o5-championships/$q$)
  on conflict (slug) do nothing;
-- END SCRAPED CONTENT
