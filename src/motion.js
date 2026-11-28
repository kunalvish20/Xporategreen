import {useLayoutEffect} from 'react';

const targets = [
  '#main .page-hero .wrap',
  '#main .logos > p',
  '#main .growth-card',
  '#main .who',
  '#main .section-head',
  '#main .section > .center',
  '#main .scroll-projects .center',
  '#main .services-grid > .service',
  '#main .process-art',
  '#main .process-copy',
  '#main .compare-grid > .compare-card',
  '#main .testimonial-grid > article',
  '#main .faq-list > details',
  '#main .blog-grid > article',
  '#main .pricing-grid > .plan-card',
  '#main .work-grid > .project',
  '#main .detail-art',
  '#main .detail-grid > div:last-child',
  '#main .contact-grid > div',
  '#main .article-body > section',
  '#main .article-body > .blog-art',
  '#main .swatches > div',
  '#main .closing-inner',
  '.footer-grid > div',
  '.footer-bottom',
];

const staggeredParents = '.services-grid, .compare-grid, .testimonial-grid, .blog-grid, .pricing-grid, .work-grid, .footer-grid';

export function useScrollReveal(path) {
  useLayoutEffect(() => {
    if (!('IntersectionObserver' in window)) return;

    const elements = [...document.querySelectorAll(targets.join(','))];
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.dataset.motion = 'visible';
          observer.unobserve(entry.target);
        }
      });
    }, {threshold: 0.08, rootMargin: '0px 0px -5% 0px'});

    elements.forEach(element => {
      if (element.dataset.motion === 'visible') return;
      if (element.parentElement?.matches(staggeredParents)) {
        const index = [...element.parentElement.children].indexOf(element);
        element.style.setProperty('--motion-delay', `${Math.min(index, 4) * 70}ms`);
      }
      element.dataset.motion = 'pending';
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
      elements.forEach(element => {
        if (element.dataset.motion === 'pending') element.dataset.motion = 'visible';
      });
    };
  }, [path]);
}
