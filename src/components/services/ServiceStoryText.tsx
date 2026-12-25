import type { ServiceStory } from "@/content/serviceStories";
import type { Locale } from "@/lib/site";

export const ServiceStoryText = ({ locale, story }: { locale: Locale; story: ServiceStory }) => (
  <div className="sp-story-body">
    {story.title || story.intro ? (
      <div className="sp-story-block">
        {story.title ? <h3 className="sp-story-title">{story.title[locale]}</h3> : null}
        {story.intro ? <p className="sp-story-text">{story.intro[locale]}</p> : null}
      </div>
    ) : null}
    {story.sections?.map((section) => (
      <div key={section.title.de} className="sp-story-block">
        <h3 className="sp-story-title">{section.title[locale]}</h3>
        <p className="sp-story-text">{section.text[locale]}</p>
        {section.points.length ? (
          <ul className="sp-story-points">
            {section.points.map((point) => (
              <li key={point.label.de}>
                <strong>{point.label[locale]}:</strong> {point.text[locale]}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    ))}
    {story.note ? (
      <div className="sp-story-block">
        <p className="sp-story-note-title">{story.note.title[locale]}</p>
        <p className="sp-story-text">{story.note.text[locale]}</p>
      </div>
    ) : null}
  </div>
);
