import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { MenubarModule } from 'primeng/menubar';

@Component({
  selector: 'app-header',
  imports: [MenubarModule, ButtonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {
  private readonly destroyRef = inject(DestroyRef);

  protected readonly isScrolled = signal(false);

  protected readonly menuItems: MenuItem[] = [
    {
      label: 'About Me',
      url: '#about',
    },
    {
      label: 'Experience',
      url: '#experience',
    },
    {
      label: 'Skills',
      url: '#skills',
    },
    {
      label: 'Education',
      url: '#education',
    },
    {
      label: 'Endorsements',
      url: '#career-endorsements',
    },
    {
      label: 'My Work',
      url: '#github',
    },
  ];

  constructor() {
    if (typeof window === 'undefined') {
      return;
    }

    const updateScrollState = (): void => {
      this.isScrolled.set(window.scrollY > 16);
    };

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });

    this.destroyRef.onDestroy(() => {
      window.removeEventListener('scroll', updateScrollState);
    });
  }

  protected scrollToContact(): void {
    document
      .getElementById('contact')
      ?.scrollIntoView({ behavior: 'smooth' });
  }
}
