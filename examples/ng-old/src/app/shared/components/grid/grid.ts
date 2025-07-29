import {
  Component,
  input,
  ElementRef,
  Renderer2,
  viewChild, computed, inject, AfterViewInit,
} from '@angular/core'

const GRID_COLUMNS = 12;

@Component({
  selector: 'app-grid',
  imports: [
  ],
  templateUrl: './grid.html',
  styleUrl: './grid.scss',
})
export class Grid implements AfterViewInit {
  mq1 = input<string>('12/*');

  childContainer = viewChild.required('childContainer', { read: ElementRef});
  children = computed(() =>  Array.from(this.childContainer().nativeElement.children));

  private readonly renderer = inject(Renderer2);

  ngAfterViewInit() {
    this.applyGridColumnSpans();
  }

  private applyGridColumnSpans() {
    const pattern = this.mq1();
    if (!pattern) return;

    const parsedPattern = this.parsePattern(pattern);

    let currentPosition = 0;

    this.children().forEach((child, index) => {
      const span = this.getSpanForIndex(parsedPattern, index);
      const gap = this.getGapForIndex(parsedPattern, index);

      this.renderer.addClass(child, `col-span-${span}`);

      if (gap > 0) {
        if (currentPosition + gap >= GRID_COLUMNS) {
          currentPosition = 0;
          this.renderer.setStyle(child, 'grid-column-start', '1');
        } else {
          currentPosition += gap;
          this.renderer.setStyle(child, 'grid-column-start', `${currentPosition + 1}`);
        }
      } else if (currentPosition + span > GRID_COLUMNS) {
        currentPosition = 0;
        this.renderer.setStyle(child, 'grid-column-start', '1');
      }

      currentPosition += span;

      if (currentPosition >= GRID_COLUMNS) {
        currentPosition = 0;
      }
    });
  }

  private parsePattern(pattern: string): {
    spans: number[],
    repeat: boolean,
    repeatSection: number[],
    gaps: Map<number, number>,
    repeatGapPositions: Map<number, number>,
    gapIndices: number[],
    repeatGapIndices: number[]
  } {
    const hasRepeat = pattern.includes('/*');
    const patternWithoutRepeat = pattern.replace('/*', '');

    const sections = patternWithoutRepeat.split('/');

    let spans: number[] = [];
    let repeatSection: number[] = [];
    let gaps = new Map<number, number>();
    let repeatGapPositions = new Map<number, number>();
    let gapIndices: number[] = [];
    let repeatGapIndices: number[] = [];
    let currentIndex = 0;

    sections.forEach((section, sectionIndex) => {
      const isRepeatSection = hasRepeat && sectionIndex === sections.length - 1;

      const sectionParts = section.split('-');

      const sectionSpans: number[] = [];
      const sectionGapIndices: number[] = [];

      sectionParts.forEach((part, partIndex) => {
        const hasGap = part.includes('(') && part.includes(')');
        const cleanPart = part.replace(/[()]/g, '');
        const span = parseInt(cleanPart, 10);

        if (hasGap) {
          const indexWithGap = currentIndex + sectionSpans.length;
          gaps.set(indexWithGap, span);
          sectionGapIndices.push(indexWithGap);

          if (isRepeatSection) {
            const positionInRepeatSection = partIndex > 0 ? partIndex - 1 : 0;
            repeatGapPositions.set(positionInRepeatSection, span);
            repeatGapIndices.push(positionInRepeatSection);
          }
        } else {
          sectionSpans.push(span);
        }
      });

      if (isRepeatSection) {
        repeatSection = sectionSpans;
      }

      spans = spans.concat(sectionSpans);
      gapIndices = gapIndices.concat(sectionGapIndices);
      currentIndex += sectionSpans.length;
    });

    return { spans, repeat: hasRepeat, repeatSection, gaps, repeatGapPositions, gapIndices, repeatGapIndices };
  }

  private getSpanForIndex(parsedPattern: {
    spans: number[],
    repeat: boolean,
    repeatSection: number[],
    gaps: Map<number, number>,
    repeatGapPositions: Map<number, number>,
    gapIndices: number[],
    repeatGapIndices: number[]
  }, index: number): number {
    const { spans, repeat, repeatSection, gapIndices } = parsedPattern;

    if (gapIndices.includes(index)) {
      if (repeat && repeatSection.length > 0) {
        return repeatSection[0];
      }
      return spans[0] || GRID_COLUMNS;
    }

    const gapsBefore = gapIndices.filter(gapIndex => gapIndex < index).length;

    const adjustedIndex = index - gapsBefore;

    if (adjustedIndex < spans.length) {
      return spans[adjustedIndex];
    }

    if (repeat && repeatSection.length > 0) {
      const positionInRepeatSection = (adjustedIndex - spans.length) % repeatSection.length;
      return repeatSection[positionInRepeatSection];
    }

    return GRID_COLUMNS;
  }

  private getGapForIndex(parsedPattern: {
    spans: number[],
    repeat: boolean,
    repeatSection: number[],
    gaps: Map<number, number>,
    repeatGapPositions: Map<number, number>,
    gapIndices: number[],
    repeatGapIndices: number[]
  }, index: number): number {
    const { gaps, repeat, repeatGapPositions, gapIndices, repeatGapIndices } = parsedPattern;

    if (gapIndices.includes(index)) {
      return gaps.get(index) || 0;
    }

    const gapsBefore = gapIndices.filter(gapIndex => gapIndex < index).length;

    const adjustedIndex = index - gapsBefore;

    if (repeat && adjustedIndex >= parsedPattern.spans.length) {
      const positionInRepeatSection = (adjustedIndex - parsedPattern.spans.length) % parsedPattern.repeatSection.length;

      if (repeatGapIndices.includes(positionInRepeatSection)) {
        return repeatGapPositions.get(positionInRepeatSection) || 0;
      }
    }

    return 0;
  }
}
