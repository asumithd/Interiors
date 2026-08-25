import { ChangeDetectionStrategy, Component } from '@angular/core';
import { About } from '../../components/about/about';
import { Contact } from '../../components/contact/contact';
import { Cta } from '../../components/cta/cta';
import { Hero } from '../../components/hero/hero';
import { Process } from '../../components/process/process';
import { Projects } from '../../components/projects/projects';
import { Services } from '../../components/services/services';
import { Testimonials } from '../../components/testimonials/testimonials';
import { WhyChooseUs } from '../../components/why-choose-us/why-choose-us';

@Component({
  selector: 'app-home',
  imports: [
    Hero,
    About,
    Services,
    Projects,
    WhyChooseUs,
    Process,
    Testimonials,
    Cta,
    Contact,
  ],
  templateUrl: './home.html',
  styleUrl: './home.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {}
