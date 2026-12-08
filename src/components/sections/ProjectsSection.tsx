import { useLanguage } from '../../i18n/language';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Code2, Expand, Images, X } from 'lucide-react';
import { SectionHeader } from '../common/SectionHeader';
import { GithubIcon } from '../common/BrandIcons';
import { portfolioData, type ProjectItem } from '../../data/portfolioData';
import './ProjectsSection.css';

function ProjectDialog({ project, onClose }: { project: ProjectItem; onClose: () => void }) {
  const { t } = useLanguage();

  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const photos = project.images ?? [];
  const photo = photos[index];
  const changePhoto = (direction: number) => setIndex(current => (current + direction + photos.length) % photos.length);

  useEffect(() => {
    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialog?.showModal();
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return createPortal(
    <dialog ref={dialogRef} className="project-dialog" aria-labelledby="project-dialog-title" onClose={onClose}
      onClick={event => { if (event.target === event.currentTarget) dialogRef.current?.close(); }}
      onKeyDown={event => {
        if (!photos.length) return;
        if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
          event.preventDefault();
          changePhoto(event.key === 'ArrowRight' ? 1 : -1);
        }
      }}>
      <div className="project-dialog-surface" data-lenis-prevent>
        <header className="project-dialog-header">
          <div><p className="project-eyebrow">{t(project.category)}</p><h3 id="project-dialog-title">{t(project.title)}</h3></div>
          <button className="project-icon-button" aria-label={t("Đóng chi tiết dự án")} autoFocus onClick={() => dialogRef.current?.close()}><X size={21} /></button>
        </header>
        {photo && <section className="project-gallery" aria-label={t('Ảnh demo {project}').replace('{project}', project.title)}>
          <div className="project-gallery-stage">
            <img src={photo.src} alt={t(photo.alt)} width={photo.width} height={photo.height} />
          </div>
          <div className="project-gallery-toolbar">
            <button className="project-icon-button" aria-label={t("Ảnh trước")} onClick={() => changePhoto(-1)}><ChevronLeft size={21} /></button>
            <p aria-live="polite">{index + 1}{t(" / ")}{t(photos.length)}<span>{t(photo.alt)}</span></p>
            <button className="project-icon-button" aria-label={t("Ảnh tiếp theo")} onClick={() => changePhoto(1)}><ChevronRight size={21} /></button>
          </div>
          <div className="project-thumbnails" aria-label={t("Chọn ảnh")}>
            {photos.map((item, i) => <button key={item.src} aria-label={t('Xem ảnh {number}: {caption}').replace('{number}', String(i + 1)).replace('{caption}', t(item.alt))} aria-pressed={i === index} onClick={() => setIndex(i)}>
              <img src={item.src} alt={t("")} width={item.width} height={item.height} loading="lazy" />
            </button>)}
          </div>
        </section>}
        <div className="project-dialog-content">
          <p className="project-dialog-intro">{t(project.description)}</p>
          <h4>{t("Chức năng chính")}</h4>
          <ul className="project-feature-list">{project.features.map(feature => <li key={feature}>{t(feature)}</li>)}</ul>
          <h4>{t("Công nghệ & cách tổ chức")}</h4>
          <p>{t(project.architectureOverview)}</p>
          <div className="project-tags">{project.tags.map(tag => <span key={tag}>{t(tag)}</span>)}</div>
          {project.note && <p className="project-note">{t(project.note)}</p>}
          <div className="project-repositories">{t(project.repositories?.map(repository => <a key={repository.url} href={repository.url} target="_blank" rel="noopener noreferrer"><GithubIcon className="w-4 h-4" />{t(repository.label)}<ArrowUpRight size={15} /></a>))}</div>
        </div>
      </div>
    </dialog>, document.body,
  );
}

export function ProjectsSection() {
  const { t } = useLanguage();

  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const projects = portfolioData.projects;
  return <section id="projects" className="py-24 md:py-32 relative">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionHeader number="03" badge="Selected work" title={t("Dự án của tôi")} description="Từ website giải trí, ứng dụng di động đến hệ thống Linux và AI trên thiết bị nhúng. Khám phá công nghệ, chức năng và những giao diện thực tế của từng dự án." />
      <div className="project-collection-summary"><span>{projects.length}{t(" DỰ ÁN")}</span><span>{t("WEB / MOBILE / SYSTEMS")}</span></div>
      <div className="project-collection">
        {projects.map(project => {
          const cover = project.images?.[0];
          return <article key={project.id} className={`project-card ${cover ? 'project-card-featured' : ''}`}>
            {cover && <button className={`project-cover ${cover.height > cover.width ? 'project-cover-portrait' : ''}`} aria-label={t('Xem ảnh demo {project}').replace('{project}', project.title)} onClick={() => setSelectedProject(project)}>
              <img src={cover.src} alt={t(cover.alt)} width={cover.width} height={cover.height} loading="lazy" />
              <span className="project-cover-label"><Images size={16} />{t(project.images?.length)}{t(" ảnh demo")}<Expand size={16} /></span>
            </button>}
            <div className="project-card-body">
              <div className="project-card-meta"><span className="project-eyebrow">{t(project.category)}</span><span className="project-status">{t(project.status)}</span></div>
              <h3>{t(project.title)}</h3><p className="project-subtitle">{t(project.subtitle)}</p>
              <p className="project-description">{t(project.description)}</p>
              <div className="project-tags">{project.tags.map(tag => <span key={tag}>{t(tag)}</span>)}</div>
              <ul className="project-feature-list">{project.features.slice(0, 3).map(feature => <li key={feature}>{t(feature)}</li>)}</ul>
              <div className="project-card-actions">
                <button onClick={() => setSelectedProject(project)}>{cover ? <Images size={17} /> : <Code2 size={17} />}{t(cover ? 'Xem demo & chi tiết' : 'Tìm hiểu dự án')}<ArrowRight size={16} /></button>
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={t(`GitHub ${project.title}`)}><GithubIcon className="w-4 h-4" />{t("GitHub")}<ArrowUpRight size={15} /></a>
              </div>
              {project.repositories && project.repositories.length > 1 && <div className="project-related-links">{project.repositories.map(repository => <a key={repository.url} href={repository.url} target="_blank" rel="noopener noreferrer">{t(repository.label)}<ArrowUpRight size={13} /></a>)}</div>}
            </div>
          </article>;
        })}
      </div>
    </div>
    {selectedProject && <ProjectDialog key={selectedProject.id} project={selectedProject} onClose={() => setSelectedProject(null)} />}
  </section>;
}
