import '../styles/notice.css';

type ShotProps = {
  src: string;
  alt: string;
  caption: string;
};

function Shot({ src, alt, caption }: ShotProps) {
  return (
    <figure className="notice-shot">
      <a href={src} target="_blank" rel="noreferrer">
        <img src={src} alt={alt} loading="lazy" decoding="async" />
      </a>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export function NoticePage() {
  return (
    <div className="notice">
      <header className="notice-top">
        <span className="notice-brand">RS3 Group Ironman</span>
        <span className="notice-tag">Notice</span>
      </header>

      <main className="notice-main">
        <p className="notice-kicker">Posted 30 November 2026</p>
        <h1 className="notice-title">The plugin is not happening.</h1>

        <p className="notice-lead">
          RS3 Group Ironman was a free, open-source group tracker for RuneScape 3 — live member
          stats, a shared bank, quests, achievements, rare drops, a world map and XP graphs for your
          whole team. People had already signed up. It is not shipping, and it is not coming back.
        </p>
        <div className="notice-cards notice-cards-top">
          <div className="notice-card">
            <h3>Looking for a group tracker?</h3>
            <p>
              Go to{' '}
              <a href="http://groupiron.com/" target="_blank" rel="noreferrer">
                groupiron.com
              </a>{' '}
              — that is the short answer, and you do not need to read the rest of this.
            </p>
          </div>
          <div className="notice-card">
            <h3>The domain is for sale</h3>
            <p>
              If you want <strong>rs3groupiron.men</strong>, message me on Discord:{' '}
              <strong>mark_7625</strong>
            </p>
          </div>
        </div>

        <div className="notice-thanks-top">
          <h2>Thank you</h2>
          <p>
            To everyone who signed up, joined the Discord, tested a build, filed a bug, sent ideas,
            or just messaged to say it looked good: thank you. Some of you waited months and were
            patient the whole way. A genuinely large amount of what this became came from people
            saying &ldquo;could it also do this&rdquo;, and it was better software every time.
          </p>
          <p>
            Thank you to Hjae, who agreed to take this on knowing it might go nowhere and got
            accused of being a fake person for his trouble. He deserved none of that and I am sorry
            I brought it to his door. And thank you to everyone who messaged privately these past
            few weeks to say they thought this was unfair — you have no idea how much that mattered
            while it was happening.
          </p>
          <p>
            Losing the time and the money stings. Losing the thing itself stings more. But building
            it, and talking to all of you while I did, was a real pleasure, and it is the only part
            of this I would do again without changing anything.
          </p>
        </div>

        <div className="notice-plea">
          <p>
            <strong>Please do not send hate at anyone named on this page.</strong> I mean that. I
            have no interest in a pile-on, and anyone who starts one is not helping me. My argument
            is with how a process was run, not with any person&rsquo;s right to exist in peace. If
            this page ends up being used as a weapon against someone, it will have done the opposite
            of what I wrote it for.
          </p>
        </div>

        <p className="notice-lead notice-lead-turn">
          The rest of this page is the explanation, because I think you are owed one rather than a
          dead link. The messages are attached so that nobody has to take my word for any part of
          it. Every screenshot is clickable at full size.
        </p>

        <section className="notice-section">
          <h2>1. What I actually did, and how it came out</h2>
          <p>
            Years ago I was involved in the RuneScape botting scene. I was in a Discord server for
            it. That breaks Jagex&rsquo;s EULA. I am not going to dress that up and I have never
            once tried to.
          </p>
          <p>
            Before starting this project I went out of my way to delete my old repositories and
            anything tied to that scene. I missed one Discord server I had forgotten I was still
            sitting in. In October 2026 I was reported for it by other users, and I was removed from
            the plugin portal Discord.
          </p>
          <p>
            To be completely clear about this, because the rest of the page is worth nothing if I
            shade it: <strong>I did not come forward. I was reported and I was banned.</strong> My
            first message to Mod Light came after that, not before it.
          </p>
          <p>
            What I did do was not deny it. I could have made a clean Discord account and buried all
            of it, and I said at the time that I had chosen not to, because that would have been the
            dishonest option and I would have deserved whatever came of it when it surfaced later.
            So I went to the moderator handling it, admitted it straight out, and asked whether
            there was a way forward.
          </p>
          <Shot
            src="/notice/convo1.png"
            alt="Discord message from Mark to Mod Light dated 20 October 2026 admitting his history, asking whether everyone else in those servers is treated the same way, and noting that a member of their team has been saying untrue things about him. Mod Light replies on 21 October that she is swamped and will respond before the end of the week."
            caption="20–21 October 2026. I admit it, ask how the rule is being applied to everyone else in those servers, and note that a member of their own team has been saying untrue things about me. The reply: swamped, will get to it."
          />
          <p>
            And here is the thing I want noted, because it matters for everything that follows. I
            was reported by other users — people who, in order to know I was in that server, had to
            be sitting in it themselves. I asked about that directly in my very first message: if
            being in those servers is disqualifying, is that standard being applied to everyone in
            them, or only to me?
          </p>
          <p>
            I did get an answer to that, eight days later, and it was this: &ldquo;you are not the
            only person who I&rsquo;ve received reports about related to botting activity.
            We&rsquo;re aiming to enforce the same standard on everyone, meaning that anyone who is
            found or suspected to be in breach of our terms of service will be removed from the
            Discord.&rdquo;
          </p>
          <p className="notice-pull">
            I was told the same standard would be applied to everyone. I have no way of knowing
            whether it was, and nothing I have seen or been told since suggests it happened.
          </p>
        </section>

        <section className="notice-section">
          <h2>2. The ruling — and the permission I was given in writing</h2>
          <p>Eight days later, the formal position arrived.</p>
          <blockquote className="notice-quote">
            If a plugin is found to have been created by an author where we detect evidence of
            RuneScape rule-breaking, that author and plugin will be banned from the API plugin
            community and will not be able to submit plugins for review.
          </blockquote>
          <p>
            Banned. Plugins archived on mod.io. mod.io account banned as well. Alongside it:
            &ldquo;this is nothing personal towards you, and you are not a bad person&rdquo;, and
            &ldquo;I believe in second chances for sure, so we might be able to revisit this in
            future.&rdquo;
          </p>
          <p>
            I accepted it. I did not appeal the ban then and I am not appealing it now. I asked one
            question, and it is the hinge the entire rest of this turns on:
          </p>
          <blockquote className="notice-quote">
            if i hand the plugin to someone else, will it be treated with the same respect as anyone
            else plugins?
          </blockquote>
          <Shot
            src="/notice/convo2.png"
            alt="Discord message from Mod Light dated 28 October 2026 setting out the formal ban policy, followed by Mark's reply the same morning asking whether a handover would be treated fairly."
            caption="28 October 2026. The ruling, and my reply five minutes later asking whether a handover would be judged on its own merits."
          />
          <p>
            I did not have to wait, or guess, or read between any lines. The answer came back five
            minutes later, and it could not have been clearer:
          </p>
          <blockquote className="notice-quote notice-quote-key">
            Yes, your plugin can be handed to someone else and we will treat it with the same merit
            as other plugins
          </blockquote>
          <p>
            That is the whole ballgame, and I want it read slowly. Not &ldquo;possibly&rdquo;. Not
            &ldquo;let me check&rdquo;. <strong>Yes</strong>, it can be handed over, and{' '}
            <strong>yes</strong>, it will be judged on the same terms as anybody else&rsquo;s work.
            In writing, from the moderator running my case, on 28 October 2026 at 11:34 in the
            morning.
          </p>
          <p>
            I then asked whether I could still help with it on the development side while somebody
            else owned it. The answer was no — I had &ldquo;technically lost&rdquo; my right to
            develop plugins — and it came with this:
          </p>
          <blockquote className="notice-quote">
            In terms of enforcement, we would probably have difficulty detecting it, but I would not
            recommend it as this could be a valid reason for denying a plugin
          </blockquote>
          <p>
            So I was told, more or less, that if I quietly kept working on it nobody would be likely
            to catch me. I did not do that. I stepped back from a project I had built, on my own, on
            the word of someone who had just told me they probably could not tell either way. I
            would like that on the record too, next to what came later.
          </p>
          <Shot
            src="/notice/handover.png"
            alt="Discord messages dated 28 October 2026. Mod Light at 11:34: 'Yes, your plugin can be handed to someone else and we will treat it with the same merit as other plugins'. Mark asks whether he can still be involved on the development side. Mod Light replies that his actions breach the EULA so she would not recommend it, noting enforcement would probably have difficulty detecting it. Mark then asks whether anything can be done about Josh, and Mod Light replies at 11:40 inviting him to send evidence to her or anyone else on the mod team."
            caption="28 October 2026, 11:34 AM. The explicit yes — “we will treat it with the same merit as other plugins” — and, five minutes later, me asking again whether anything can be done about Josh."
          />
          <p className="notice-pull">
            Everything I did over the following three weeks, I did because of that message. It was
            not a hint I over-read. It was a yes.
          </p>
        </section>

        <section className="notice-section">
          <h2>3. I gave my project away, because I was allowed to believe that would work</h2>
          <p>
            I handed the whole thing to a friend, Hjae. Months of work, for nothing, to someone
            else&rsquo;s name — because that was the route I had been shown and I would rather the
            thing existed without me than not exist at all.
          </p>
          <p>
            He took over the repository. The Reddit account he had made was shadowbanned, so I gave
            him mine rather than restart from an account with no history, and I transferred the
            Discord server to him rather than spin up an empty one, because people were already in
            it. None of that was hidden, and when it was put to me I explained every bit of it the
            same day without hesitating.
          </p>
          <p>
            I did not do any of it quietly. At 5:23 PM that same afternoon I told Mod Light it was
            done, linked Hjae&rsquo;s GitHub, and said &ldquo;ima just stay hands off as tbh all i
            want is for this to get into community hand&rdquo;. Two minutes later:
          </p>
          <blockquote className="notice-quote">
            Thank you Mark, as well for your understanding in the situation
          </blockquote>
          <p>
            That is the handover being announced and acknowledged, on the record, on the same day it
            was authorised. Nobody told me to undo it. Nobody said it would not count.
          </p>
          <p>Within days I was told he was suspected of being an alt account of mine.</p>
          <Shot
            src="/notice/alt1.png"
            alt="Discord message from Mod Light dated 4 November 2026 listing circumstantial evidence that Hjae is an alt account of Mark's."
            caption="4 November 2026. The case against us: a four-month-old Reddit thread, a Discord invite, a Reddit username, and a repository transfer."
          />
          <blockquote className="notice-quote">
            Unfortunately again this is something that is based on circumstantial evidence and this
            type of stuff is becoming a bit of a timesink honestly, so I&rsquo;m sorry if this is
            incorrect. We&rsquo;re not going to ban based off this evidence alone but we&rsquo;re
            not comfortable at this moment reinstating the threads on Discord as we suspect
            it&rsquo;s you still working on it.
          </blockquote>
          <p>
            Read that carefully, because it is the shape of the whole thing. The evidence is
            conceded to be circumstantial. The possibility that it is simply <em>wrong</em> is
            conceded in the same sentence. And the outcome does not move either way. If the evidence
            being admittedly weak and possibly incorrect changes nothing about the result, then the
            evidence was never what was driving the result.
          </p>
        </section>

        <section className="notice-section">
          <h2>4. Every item on that list had an answer, given the same day</h2>
          <ul className="notice-list">
            <li>
              <strong>The Reddit account.</strong> Handed over, because the one he made was
              shadowbanned. Explained openly the moment it was raised, with no attempt to deny it —
              and letting somebody else post from your account is{' '}
              <a
                href="https://www.reddit.com/r/ModSupport/comments/c4xdpx/comment/erz5aud/"
                target="_blank"
                rel="noreferrer"
              >
                not against Reddit&rsquo;s rules
              </a>{' '}
              in the first place, which I showed at the time.
            </li>
            <li>
              <strong>
                <a
                  href="https://www.reddit.com/r/runescape/comments/1v09h69/rs3_group_ironman_tracker/"
                  target="_blank"
                  rel="noreferrer"
                >
                  The four-month-old Reddit thread
                </a>
                .
              </strong>{' '}
              Mine, announcing an early alpha demo months before the project proper. I had forgotten
              it still carried a Discord invite.
            </li>
            <li>
              <strong>The server that invite led to.</strong> A server I had set up so people could
              talk about that early alpha. <em>Nobody ever joined it. It was never used.</em> When
              the plugin was actually built I made a dedicated Discord instead, announced on{' '}
              <a
                href="https://www.reddit.com/r/runescape/comments/1xn2rjt/"
                target="_blank"
                rel="noreferrer"
              >
                a newer Reddit thread
              </a>
              .
            </li>
            <li>
              <strong>&ldquo;Only you are in the server and it shows you own it&rdquo;.</strong>{' '}
              Completely true — of that server. It is empty and I own it because not one person ever
              joined it. The real Discord is the dedicated one, and it is the one I transferred to
              Hjae, where I am a member and not the owner.
            </li>
          </ul>
          <Shot
            src="/notice/runeguess.png"
            alt="The RuneGuess Discord server on 4 November 2026, showing one member online (Mark_, the owner), an unused rs3-group-tracker category with chat and suggestions channels, and a system message reading 'Welcome Mod Light. Say hi!' timestamped 11/4/2026 11:20 AM."
            caption="The server she joined, at 11:20 AM on 4 November 2026 — her arrival is the first thing that ever happened in it. One member, no messages, an unused category from an alpha demo nobody signed up for."
          />
          <p>
            That is the whole of it. She followed an invite from a four-month-old thread, landed in
            a side project&rsquo;s empty server, and found exactly what an empty server looks like:
            one person, who owns it. The emptiness she read as suspicious is explained completely by
            nobody ever having joined.
          </p>
          <p className="notice-pull">
            And the{' '}
            <a
              href="https://www.reddit.com/r/runescape/comments/1xn2rjt/"
              target="_blank"
              rel="noreferrer"
            >
              newer thread
            </a>{' '}
            — the one that links the real Discord, with real people in it — was already in her own
            list of evidence, directly beneath{' '}
            <a
              href="https://www.reddit.com/r/runescape/comments/1v09h69/rs3_group_ironman_tracker/"
              target="_blank"
              rel="noreferrer"
            >
              the old one
            </a>
            .
          </p>
          <Shot
            src="/notice/alt2.png"
            alt="Discord conversation from 4 November 2026 in which Mark explains the Reddit handover, offers photo ID for both himself and Hjae, and shows that he is a member rather than the owner of the current server while the flagged thread is four months old."
            caption="4 November 2026. I show the member list of the real server, where I am not the owner, and the thread is confirmed as four months old — and the conclusion still does not move: “however the 'showcue' account is yours as you mentioned so thats why it's being flagged.”"
          />
          <p>
            Then Hjae and I offered photo ID, from our own separate accounts, to end the question
            permanently. A few hours later we sent it. Two grown adults handed government
            identification to a games community moderation process to prove they were two different
            people.
          </p>
          <p className="notice-pull">
            Nobody asked us for it. That is the part I want on the record. It was not demanded of
            me, I was not threatened with anything, and I was not under any obligation — I offered
            it myself, within hours, because I wanted the matter settled and I had nothing to hide.
          </p>
          <p>
            It made no difference whatsoever. No conclusion changed, nothing was reinstated, and
            seven days later I was told the handover had never been possible in the first place. I
            would still do it again, because it was the right way to answer an accusation. But I
            think it says something that the furthest anyone went to resolve this was the person
            being accused.
          </p>
        </section>

        <section className="notice-section notice-section-key">
          <h2>5. Then the yes became a no</h2>
          <p>
            On <strong>10 November 2026</strong>, thirteen days after the handover was approved and
            six days after I sent my ID, the position reversed completely:
          </p>
          <blockquote className="notice-quote notice-quote-key">
            I spoke with our legal team and under Schedule 4 of the EULA, we&rsquo;re going to
            re-assign plugins ourselves rather than allow users who have broken the EULA to
            re-assign them. This means that unfortunately you will not be permitted to re-assign
            your plugins yourself, it&rsquo;s on Jagex to assign them.
          </blockquote>
          <p>I said what anybody would say:</p>
          <blockquote className="notice-quote">
            the fact i asked also if someone else can take over and you said yes is and unfair tbh ?
          </blockquote>
          <p>The reply, the following morning:</p>
          <blockquote className="notice-quote">
            apologies, i didn&rsquo;t actually know how re-assignment works at the time, just that
            plugins can be re-assigned. thankfully now i&rsquo;ve checked with the legal team and
            will remember moving forwards!
          </blockquote>
          <Shot
            src="/notice/end.png"
            alt="Discord messages from 11 November 2026. Mod Light apologises for not knowing how plugin re-assignment works, Mark asks whether it counts as re-assignment when the plugin was never live, and Mod Light replies that any plugins he created count as abandoned because of the EULA breach."
            caption="11 November 2026. The end of it."
          />
          <p>
            The EULA clause on re-assignment concerns <em>abandoned</em> plugins. This plugin was
            never live. It never reached the hub. It could not be abandoned, because it had never
            been anything. I pointed that out. The answer:
          </p>
          <blockquote className="notice-quote">
            Any plugins that you&rsquo;ve created would count as abandoned bc of breach of the EULA
          </blockquote>
          <p>
            So: the plugin is &ldquo;abandoned&rdquo; because I breached the EULA. Being abandoned,
            it cannot be re-assigned. Therefore handing it to somebody with a spotless record could
            never have worked — not on 11 November, and not on 28 October either, because nothing
            about my situation changed in between.
          </p>
          <p>Put the two messages next to each other. Same person. Fourteen days apart.</p>
          <div className="notice-versus">
            <div className="notice-versus-side">
              <span className="notice-versus-date">28 October 2026, 11:34</span>
              <p>
                &ldquo;Yes, your plugin can be handed to someone else and we will treat it with the
                same merit as other plugins&rdquo;
              </p>
            </div>
            <div className="notice-versus-side">
              <span className="notice-versus-date">11 November 2026, 09:29</span>
              <p>
                &ldquo;Any plugins that you&rsquo;ve created would count as abandoned bc of breach
                of the EULA&rdquo;
              </p>
            </div>
          </div>
          <p className="notice-pull">
            I was not told no and left to guess. I was told <em>yes</em>, in writing, and I acted on
            it — and then I was investigated for acting on it, and finally told it had never been
            allowed.
          </p>
          <p>
            This is the part I cannot make peace with. On the strength of that yes, between 28
            October and 11 November, I gave away a project I had put months and my own money into. I
            handed it to a friend who promptly had his name dragged through an alt-account
            accusation for agreeing to help me. I volunteered photographic ID to a stranger on
            Discord to clear his name and mine. I stopped working on my own software because I was
            told I had lost the right to.
          </p>
          <p>
            Every one of those things was done in reliance on a sentence that turned out not to be
            true. And it did not stop being true somewhere along the way — by the explanation I was
            eventually given, it was never true on the morning it was written.
          </p>
          <p>
            I am not going to call it a deliberate lie, because I do not believe it was one, and the
            11 November message reads to me like somebody who genuinely had not checked. But I am
            not going to let it be filed as a small administrative slip either. Either that yes was
            wrong when it was given, or it was right and was overridden later without anybody telling
            me. There is no third option, and in both of them I am the only person who paid for it.
          </p>
          <p className="notice-pull">
            &ldquo;I didn&rsquo;t actually know how re-assignment works at the time&rdquo; is a
            perfectly human thing to say. It is a very different thing to say <em>after</em> someone
            has already given their project away on your say-so.
          </p>
          <p>
            So let me say plainly what I think should have happened, because it is not dramatic and
            I have never once asked for more than this.
          </p>
          <p>
            I am not arguing the ban should be overturned. I broke the EULA, that is mine to carry,
            and a rule that bends whenever somebody is upset about it is not a rule worth having. I
            am not asking for anybody to be disciplined, or removed, or even spoken to.
          </p>
          <p className="notice-pull">
            I think an exception should have been made. One exception, for one plugin, that was
            already out of my hands and in somebody else&rsquo;s name.
          </p>
          <p>
            Not as a favour, and not because I think the rule is wrong. Because when a person is
            told <em>yes</em> in writing by the person running their case, acts on it immediately
            and at real cost, and is then told the yes was a mistake — the cost of that mistake
            should sit with the people who made it, not with the person who relied on it. That is
            not a special plea. It is how every serious organisation handles its own errors.
            Somebody gave me permission they did not have the knowledge to give. I did exactly what
            I was told I could do. The handover should have been allowed to stand.
          </p>
          <p>
            &ldquo;I believe in second chances for sure&rdquo; was written to me on the same day as
            the yes, by the same person. I took it at face value, and I acted on it, and that turned
            out to be the most expensive thing I did.
          </p>
        </section>

        <section className="notice-section notice-section-key">
          <h2>6. &ldquo;A bit of a timesink&rdquo;</h2>
          <p>
            I want to be careful here, so let me say it first and plainly:{' '}
            <strong>I have no hatred for Jagex staff and I do not want anyone to.</strong> They have
            a hard job, an enormous community, and far more reports than hours. I am sure Mod Light
            was genuinely swamped, and nothing on this page is a claim that she is a bad person.
          </p>
          <p>But I am not letting this one go either.</p>
          <blockquote className="notice-quote">
            this type of stuff is becoming a bit of a timesink honestly
          </blockquote>
          <p>
            That was written to me, in the middle of an accusation that I was running a fake
            identity, while I was answering every message within hours and volunteering my passport
            to clear my name. &ldquo;This type of stuff&rdquo; was me. The timesink was me defending
            myself from something they raised, on evidence they described in the same breath as
            circumstantial and possibly wrong.
          </p>
          <p>And it was not once. Later the same afternoon:</p>
          <blockquote className="notice-quote">
            I can&rsquo;t really like directly prove it either way, this is all based on reports of
            information, and I agree it is getting silly and becoming a huge timesink
          </blockquote>
          <blockquote className="notice-quote">
            Feel free to, however I&rsquo;ll be OOO later this week as a heads up and may not have
            time to do a full on batman police investigation on this
          </blockquote>
          <p>
            That second one was the reply to me offering to send photographic identification. I had
            just said that my friend and I would both hand over our passports to settle an
            accusation neither of us had invited, and the response was that there might not be time
            for a batman police investigation.
          </p>
          <p className="notice-pull">
            Read the admission inside it, too: &ldquo;I can&rsquo;t really like directly prove it
            either way, this is all based on reports of information.&rdquo; Unprovable, sourced from
            reports, and tiring to look into — and the outcome still landed entirely on me.
          </p>
          <p>
            The role is <em>community manager</em>. Talking to the community is not an interruption
            of the job — it <em>is</em> the job. I was the community. I was a member of it writing
            free, open-source software for their platform, in my own time, at my own expense, asking
            for nothing back. No revenue, no ads, no paywall. I paid for the domain and the server
            out of my own pocket so that group ironmen could track their accounts for nothing.
          </p>
          <p className="notice-pull">
            To volunteer months of unpaid work, cooperate with every request, and be told that your
            existence in the process is becoming a timesink — that is disrespectful, and it is
            unfair, and no amount of being busy makes it the right thing to say to someone.
          </p>
          <p>
            I would have accepted a flat &ldquo;no, and here is why&rdquo; on day one without a word
            of complaint. What I will not accept is being treated as an inconvenience for taking
            seriously a process I was told to take seriously.
          </p>
        </section>

        <section className="notice-section notice-section-opinion">
          <h2>7. The part I cannot un-notice</h2>
          <p className="notice-flag">
            Everything above this line has a screenshot under it. What follows does not.{' '}
            <strong>I am not accusing anybody of conspiring against me</strong>, and I do not think
            that is what happened. But there is a run of coincidences here that I have not been able
            to stop noticing, and since I have been asked about it repeatedly I would rather set it
            out plainly than hint at it. Weigh it however you like.
          </p>
          <p>
            Start with the obvious. I had been sitting forgotten in that server for years. I do not
            advertise it, I do not post in it, and I had removed everything else connected to that
            part of my past before I started this project.
          </p>
          <p className="notice-pull">
            So how did it surface at the exact moment my plugin was about to go live? I was reported
            by other users — and to know I was in that server, they had to be in it themselves.
          </p>
          <p>
            That is not a clever gotcha, it is just arithmetic, and it is the question I asked on
            day one: is this standard being applied to everyone in those servers, or only to me? The
            people who reported me were, on the face of it, in exactly the position I was banned
            for. I was told the same standard would be enforced on everyone. As far as I can tell,
            I am the one it was enforced on.
          </p>
          <p>
            A rule that is enforced against the person who gets pointed at, and not against the
            people doing the pointing from inside the same room, is not really a rule. It is a
            decision about a person, wearing a rule as a costume.
          </p>
          <p>
            Now the part that felt personal to me, in the order it actually happened.
          </p>
          <p>
            The first time Josh — TheJoshJ, a plugin council member — ever spoke to me was{' '}
            <strong>13 October 2026</strong>, six days before the plugin portal went live. He opened
            an issue on <span className="notice-nolink">rspluginpulse.com</span>, my plugin
            statistics site: a free public tracker of plugin install numbers that I built and gave
            away for nothing.
          </p>
          <blockquote className="notice-quote">
            Plugin dependencies deserve to be heard as well. How dare you silence their voices and
            prevent them from showing up?
          </blockquote>
          <p>
            That is not a bug report. It is a jab at a free thing I made, from somebody on the
            plugin council, and it is the entirety of our relationship up to that point.
          </p>
          <Shot
            src="/notice/pulse.png"
            alt="GitHub issue 'Dependency plugins are hidden. #1' opened by TheJoshJ on Oct 13 2026, reading 'Plugin dependencies deserve to be heard as well. How dare you silence their voices and prevent them from showing up?', with a link to the relevant page on rspluginpulse.com, followed by Mark7625's reply on Oct 15."
            caption="13 October 2026, on my own statistics site's repository — six days before the plugin portal opened, and the first contact I ever had with him."
          />
          <p>Here is how I answered it, two days later.</p>
          <Shot
            src="/notice/ghissue2.png"
            alt="Mark7625 replying on the GitHub issue explaining that dependency plugins inflate install numbers, that he was tracking the data either way, and confirming they are showing now."
            caption="15 October 2026. I explained the reasoning, made the change, apologised, and closed it."
          />
          <p>
            I fixed the thing and said sorry. I would like that on the record, because of what came
            next.
          </p>
          <p>
            A few days after that, he was in the Twitch chat of{' '}
            <strong>TheRSGuy</strong> — a popular RuneScape content creator Josh develops for —
            telling people I had stolen source code from other plugins and reverse-engineered them.
          </p>
          <Shot
            src="/notice/stream.png"
            alt="Twitch chat messages from user imjoshj_ claiming the person who made the website stole all of the source code from plugins and reverse-engineered them."
            caption="TheRSGuy's Twitch chat, days after the GitHub issue. “Also the guy who made that website steal all of the source code from plugins and reverse-engineered them to make his” — corrected a few minutes later to “stole*”."
          />
          <p>
            This is not a difficult claim to check, which is exactly what makes it remarkable that
            it was made at all. The plugins are public. My site and my plugin were open source. The
            language is not compiled — when you download it, you are already reading the source.
            There is nothing to reverse-engineer and nothing to steal, because all of it was
            published, by its authors, deliberately, for anyone to read. The accusation is not
            merely false; it is not even a coherent thing to accuse someone of.
          </p>
          <p>
            And it did not land as one viewer&rsquo;s opinion in a chat box. It came from somebody
            who sits on the plugin council and develops for the streamer whose chat he said it in.
            When a person with that standing tells a big audience you steal code, it stops being an
            opinion and becomes the thing people half-remember about you.
          </p>
          <p>I asked him to show the proof. He blocked me and stopped replying.</p>
          <p>
            And then I did nothing about it. I want to be clear about that, because it is not a
            detail that flatters my case and I am not going to tidy it away: I did not report him.
            Not to a moderator, not to Jagex, not to anybody. I sat on the screenshots and said
            nothing, for weeks, because he is on the team and I could not see a version of
            complaining that did not turn into drama. So I let it go.
          </p>
          <p>
            It only ever came up at all because I was already banned and already talking to Mod
            Light. I mentioned it twice, and both times are on this page. In my very first message
            on 20 October:
          </p>
          <blockquote className="notice-quote">
            I&rsquo;ve also got screenshots of JoshJ saying things about me that simply aren&rsquo;t
            true, and despite him being part of your team, I&rsquo;ve not made a big fuss about it.
            I don&rsquo;t really see the point in causing drama over it, and that&rsquo;s the last
            thing I want.
          </blockquote>
          <p>
            And again on 28 October, in the same conversation where I was given permission to hand
            the plugin over — the message immediately after it, in the same screenshot above:
          </p>
          <blockquote className="notice-quote">
            can anything be done about Josh, as if i make it to new owner i don&rsquo;t want him to
            carry on slandering the plugin anymore then he has for the new person, for no reason tbh
            even tho he was doing it before i even met him
          </blockquote>
          <p>
            Note what I was asking for. Not a punishment. Not an apology. Not even for him to take
            it back. I was asking whether the person taking my project over could be spared it.
          </p>
          <p>
            And in fairness, that one did get an answer, one minute later:
          </p>
          <blockquote className="notice-quote">
            If you have any separate concerns, please send evidence to me or anyone else on the mod
            team and we can review!
          </blockquote>
          <p>
            So I sent it. Twelve minutes later, at 11:52 that same morning, I sent the screenshots
            and wrote this:
          </p>
          <blockquote className="notice-quote">
            I have also attached a screenshot of what he has been saying about the group site, on
            thersguy streams and other streams and in discord that just aint true, and tbh does even
            make sense, just straight up slandering me, he has also carried on saying this since in
            discords and streams. You can see how it feels targeted tbh. I did send him a nice
            message asking him to explain himself for some context to clear it up just to be
            blocked, I can get more proof if needed, I don&rsquo;t want to cause drama but it does
            feel targeted and other people has been sending these messages asking what he has
            against me
          </blockquote>
          <p className="notice-pull">
            Three screenshots, attached, within twelve minutes of being asked for them. I never
            received a reply to that message. Not that day, not in the five weeks since.
          </p>
          <p>
            The next thing I heard from her, four hours later, was an answer to a different question
            I had asked in between. The Josh evidence was never mentioned again by anybody.
          </p>
          <p className="notice-pull">
            I stayed quiet about a member of their team publicly calling me a thief, for weeks,
            specifically so as not to cause trouble for anybody. When I was finally invited to put
            it in writing, I did so inside a quarter of an hour, and nothing happened at all.
          </p>
          <p>Now put the dates in order:</p>
          <ul className="notice-list">
            <li>
              <strong>13 October 2026</strong> — Josh opens that issue on my statistics site. First
              contact.
            </li>
            <li>
              <strong>15 October 2026</strong> — I make the change he asked for and apologise.
            </li>
            <li>
              <strong>A few days later</strong> — he is in TheRSGuy&rsquo;s Twitch chat saying I
              steal source code.
            </li>
            <li>
              <strong>19 October 2026</strong> — the plugin portal goes live. (&ldquo;Plugin support
              was released on 19 October 2026&rdquo;, per the RuneScape Wiki.)
            </li>
            <li>
              <strong>20 October 2026</strong> — I have already been reported and banned, and send
              my first message to Mod Light.
            </li>
          </ul>
          <p>
            Now the part I keep coming back to. At that point my statistics site was live — it was
            public, anyone could use it, and it is what he had gone after. The{' '}
            <strong>Group Ironman plugin was not public</strong>. It had not been released, it was
            not on the hub, and nobody outside a small Discord had ever seen it.
          </p>
          <p className="notice-pull">
            And yet by the time he was in stream chats talking about me, he was talking about that
            plugin too — a plugin nobody could download, look at, or form an opinion about.
          </p>
          <p>
            So whatever he decided about me, he did not decide it by using the Group Ironman plugin,
            because there was nothing to use. It began with a free download counter I built and gave
            away, and it had already moved on to a project that did not exist publicly yet.
          </p>
          <p>
            All of this starts <em>before</em> the portal exists and before the plugin exists. That
            is what I was trying to say to Mod Light on 28 October, and I will let my own words from
            the time stand:
          </p>
          <blockquote className="notice-quote">
            he has been out to get me from even before the discord channel based on issues on my
            repos and then the messages i been sent, its not a good look for you or his team
          </blockquote>
        </section>

        <section className="notice-section">
          <h2>8. What I cannot prove</h2>
          <p>
            I am going to be straight with you about where my receipts stop, because a page like
            this is worth nothing if it overstates itself.
          </p>
          <ul className="notice-list">
            <li>I cannot prove who reported me, or that Josh did.</li>
            <li>
              I cannot prove the moderation decisions were influenced by him rather than reached
              independently.
            </li>
            <li>
              I cannot prove I was treated differently from others in the same position, because I
              was never told how — or whether — anyone else was dealt with. What I can tell you is
              that people in that Discord have said to me, including very recently, that there are
              still multiple members with botting histories sitting in it.{' '}
              <strong>I am not publishing those messages.</strong> The people who told me did so in
              confidence and do not deserve to be dragged into this for being straight with me. So
              take it as exactly what it is: something I have been told, by more than one person,
              which I am choosing not to evidence.
            </li>
            <li>
              I cannot prove Josh had anything to do with the report that got me banned, and I am
              not asserting he did. But I am suspicious of it, and I would rather say that honestly
              than pretend to a neutrality I do not feel. Three things sit behind it: his position
              on the plugin council; the way he chose to make first contact with me, a jab at my
              free statistics site rather than a bug report, before the portal had even opened; and
              then telling a stream chat that I steal code, which is both false and checkably false.
              Any one of those alone is nothing. I find the three of them together hard to read as
              nothing.{' '}
              <strong>That is a suspicion and not a finding, and I am leaving it as one.</strong>
            </li>
            <li>
              I cannot prove any of this is connected to the ban at all. The timing is mine to find
              striking and yours to dismiss.
            </li>
          </ul>
          <p>
            What I <em>can</em> show is all on this page: the ban, the admission, the handover I was
            allowed to believe in, the alt accusation, that accusation&rsquo;s
            evidence collapsing item by item inside a single afternoon, the passports, &ldquo;a bit
            of a timesink&rdquo;, and the real answer arriving a week later alongside &ldquo;I
            didn&rsquo;t actually know how re-assignment works at the time&rdquo;.
          </p>
          <p>
            What I believe, and cannot prove, is that by the end I was being handled as a problem to
            be closed rather than a person to be assessed. I do not think anybody set out to do that
            to me. I think it is simply what happens when something becomes a timesink.
          </p>
        </section>

        <section className="notice-section">
          <h2>9. Where that leaves it</h2>
          <p>
            I am done. Not out of spite — there is simply nothing left to try. I admitted what I had
            done the moment it was put to me. I accepted the ban without argument. I gave the whole
            project away rather than fight to keep it, on written permission to do so. I transferred
            it properly and said so openly. I volunteered my identification without being asked. I
            answered every single message within hours, politely, for five weeks.
          </p>
          <p>
            The answer is no, and by the terms finally given on 11 November, the answer was never
            going to be anything else. There was no version of me behaving better that would have
            changed this.
          </p>
          <p>
            So the site is off and the backend is shut down. Nothing has been deleted — the code and
            every page still exist, they simply do not serve anybody anymore.
          </p>
          <p className="notice-pull">
            But I want to be completely clear about one thing: I would still like this plugin to
            happen. If Jagex gave permission for Hjae to carry it on, I would be delighted. That
            offer does not expire and there is no catch in it.
          </p>
          <p>
            I am not asking to be let back in. I do not want ownership, I do not want credit, and I
            am not looking to be involved — I accepted that part weeks ago and I am not relitigating
            it here. I would just rather the thing existed than not. It was built for group ironmen
            who wanted to see their team&rsquo;s progress in one place, it was always going to be
            free, and none of the reasons it is gone have anything to do with Hjae, who has done
            nothing wrong in any of this beyond agreeing to help a friend.
          </p>
          <p>
            If anybody at Jagex ever wants to revisit it, the answer from me is yes, immediately,
            and I will hand over anything that helps. Until then, this page is where it rests.
          </p>
          <p>
            If you came here looking for a tracker, there is a link to one at the top of this page.
            Take care of each other, and good luck with your groups.
          </p>
          <p className="notice-sign">— Mark</p>
        </section>

        <section className="notice-section notice-legal">
          <h2>Copyright and use</h2>
          <p>
            The site, the API and the plugin are the work of myself and Hjae. There is no open
            licence on any of it and there never has been — the repository has always been all
            rights reserved.
          </p>
          <p>Saying it plainly, because I would rather nobody had to guess:</p>
          <ul className="notice-list">
            <li>
              <strong>Do not deploy, host or run this site or its server</strong>, in whole or in
              part, publicly or for anybody else.
            </li>
            <li>
              <strong>Do not reuse the code</strong> to stand up your own version of it.
            </li>
          </ul>
          <p>To do either of those things, you need all three of the following:</p>
          <ol className="notice-list">
            <li>Written permission from me — mark_7625 on Discord.</li>
            <li>Written permission from Hjae.</li>
            <li>
              Written confirmation from a Jagex moderator that you are permitted to run it.
            </li>
          </ol>
          <p className="notice-pull">
            All three. Not one, not two. The third is not a formality and I will not waive it.
          </p>
          <p>
            That condition exists for one reason, and it is the entire subject of this page: I was
            told yes by somebody who turned out not to have checked, and I lost the project over it.
            I am not going to let somebody else end up where I am because they took my word for
            something I am not in a position to give. Get it in writing from Jagex first. Then come
            and talk to me, and I will help you however I can.
          </p>
        </section>
      </main>

      <footer className="notice-foot">
        <span>© 2026 Mark7625 and Hjae. All rights reserved.</span>
        <span>Discord: mark_7625</span>
      </footer>
    </div>
  );
}
