
type ProjectCardProps = {
    title: string;
    category: string;
    image: string;
    link: string;
};

export default function ProjectCard({
    title,
    category,
    image,
    link,
}: ProjectCardProps) {
    return (
        <article className="project-card">
            <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="project-image"
            >
                <img src={image} alt={title} />

                <span className="project-view">
                    Ver projeto ↗
                </span>
            </a>

            <div className="project-info">
                <div>
                    <span className="project-category">
                        {category}
                    </span>

                    <h3>{title}</h3>
                </div>

                <span className="project-arrow">↗</span>
            </div>
        </article>
    );
}
