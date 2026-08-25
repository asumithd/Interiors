import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { BUSINESS, Project, whatsappLink } from '../../config/business.config';
import { Icon } from '../../shared/icon';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-projects',
  imports: [Icon, RevealDirective],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Projects {
  protected readonly business = BUSINESS;
  protected readonly waLink = whatsappLink();

  protected readonly activeCategory = signal<string>('All');

  protected readonly filteredProjects = computed<Project[]>(() => {
    const category = this.activeCategory();
    if (category === 'All') return BUSINESS.projects;
    return BUSINESS.projects.filter((p) => p.category === category);
  });

  protected setCategory(category: string): void {
    this.activeCategory.set(category);
  }
}
