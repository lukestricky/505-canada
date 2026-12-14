-- Fleets as listed on the old 505.ca site (Fleets menu), with their descriptions.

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
on conflict (slug) do update set
  name = excluded.name, region = excluded.region,
  description = excluded.description, captain_name = excluded.captain_name;

update public.profiles set home_fleet_id = (select id from public.fleets where slug = 'vancouver')
where home_fleet_id = (select id from public.fleets where slug = 'pacific');

delete from public.fleets where slug in ('quebec', 'pacific', 'atlantic');
