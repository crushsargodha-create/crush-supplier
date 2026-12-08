import { Component, computed, signal } from '@angular/core';

type CategorySlug =
  | 'building-material'
  | 'a-class'
  | 'b-class'
  | 'c-class'
  | 'road-material'
  | 'road-class-a'
  | 'road-class-b';

interface Product {
  title: string;
  category: CategorySlug;
  detail: string;
  image: string;
}

interface Category {
  slug: CategorySlug;
  title: string;
  parent?: CategorySlug;
  image: string;
  description: string;
}

const CATEGORY_PREFIX = '#/category/';
const SHOP_HASH = '#/shop';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  // Primary number: used for calls and WhatsApp everywhere on the site.
  protected readonly primaryPhone = '+92 371 1626774';
  // Secondary number: shown as an extra call option.
  protected readonly secondaryPhone = '+92 300 6126774';
  protected readonly businessAddress = 'Pull 111 Market Sargodha';
  protected readonly callHref = 'tel:+923711626774';
  protected readonly secondaryCallHref = 'tel:+923006126774';
  protected readonly whatsappHref =
    'https://wa.me/923711626774?text=I%20need%20a%20bulk%20crush%20aggregate%20quote.';
  protected readonly mobileMenuOpen = signal(false);

  protected readonly trustSignals = [
    'Factory wholesale rates',
    'Direct Punjab delivery',
    'Lab-tested aggregate',
    'Accurate quantity',
  ];

  protected readonly bestSellers = [
    {
      category: 'Building Material',
      title: 'Regular Crush | Pan Crush | C Class | 5 mm TO 10 mm',
      detail: 'Fine regular crush for plaster, flooring, and finishing works.',
      image: 'assets/product-pan-crush.webp',
    },
    {
      category: 'A Class',
      title: 'Plant Crush | Poni | A Class | 25mm to 38mm',
      detail: 'High-strength plant crush for foundations and RCC work.',
      image: 'assets/product-poni.webp',
    },
    {
      category: 'Class A',
      title: 'A Class | Water Bound | 2 Inch To 3 Inch',
      detail: 'Road-grade water bound material for base and sub-base layers.',
      image: 'assets/product-water-bound.webp',
    },
    {
      category: 'A Class',
      title: 'Plant Crush | Adhi Down | A Class | 16mm To 20mm',
      detail: 'Consistent graded aggregate for concrete and commercial builds.',
      image: 'assets/product-adhi-down.webp',
    },
  ];

  // Every category page reads from these two lists. To add, remove or rename a product,
  // edit `products` below; the category pages, menu and product counts update automatically.
  protected readonly categoryList: Category[] = [
    {
      slug: 'building-material',
      title: 'Building Material',
      image: 'assets/category-building.jpg',
      description: 'Plant, semi plant and regular crush in every standard size for houses, commercial buildings, foundations and RCC work.',
    },
    {
      slug: 'a-class',
      title: 'A Class',
      parent: 'building-material',
      image: 'assets/category-a-class.jpg',
      description: 'High-strength plant crush for foundations, slabs, beams and columns.',
    },
    {
      slug: 'b-class',
      title: 'B Class',
      parent: 'building-material',
      image: 'assets/category-b-class.webp',
      description: 'Semi plant crush for general construction at an economical rate.',
    },
    {
      slug: 'c-class',
      title: 'C Class',
      parent: 'building-material',
      image: 'assets/category-building.jpg',
      description: 'Regular crush for non-structural work, plaster, flooring and finishing.',
    },
    {
      slug: 'road-material',
      title: 'Road Material',
      image: 'assets/product-water-bound.webp',
      description: 'Base course, sub base, water bound and stone dust for roads and site development.',
    },
    {
      slug: 'road-class-a',
      title: 'Class A',
      parent: 'road-material',
      image: 'assets/product-water-bound.webp',
      description: 'Plant-grade road material for highways, main roads and heavy traffic.',
    },
    {
      slug: 'road-class-b',
      title: 'Class B',
      parent: 'road-material',
      image: 'assets/crushed-stone-plant.jpg',
      description: 'Economical road material for access roads, streets and yards.',
    },
  ];

  protected readonly products: Product[] = [
    {
      title: 'Plant Crush | Poni | A Class | 25mm to 38mm',
      category: 'a-class',
      detail: 'Large plant crush for foundations, RCC and heavy-duty concrete.',
      image: 'assets/product-poni.webp',
    },
    {
      title: 'Plant Crush | Adhi Full | A Class | 20mm To 25mm',
      category: 'a-class',
      detail: 'Full-size plant crush for slabs, beams and structural concrete.',
      image: 'assets/category-a-class.jpg',
    },
    {
      title: 'Plant Crush | Adhi Down | A Class | 16mm To 20mm',
      category: 'a-class',
      detail: 'Graded plant crush for concrete and commercial builds.',
      image: 'assets/product-adhi-down.webp',
    },
    {
      title: 'Plant Crush | 3 Sutter | A Class | 10mm To 16mm',
      category: 'a-class',
      detail: 'Medium plant crush for columns, lintels and general concrete.',
      image: 'assets/category-b-class.webp',
    },
    {
      title: 'Plant Crush | Pan Crush | A Class | 5 mm To 10 mm',
      category: 'a-class',
      detail: 'Fine plant crush for lightweight concrete and finishing works.',
      image: 'assets/product-pan-crush.webp',
    },
    {
      title: 'Semi Plant Crush | Adhi Down | B Class | 16 mm To 20 mm',
      category: 'b-class',
      detail: 'Economical graded crush for everyday concrete work.',
      image: 'assets/product-adhi-down.webp',
    },
    {
      title: 'Semi Plant Crush | 3 Sutter | B Class | 10 mm To 15 mm',
      category: 'b-class',
      detail: 'Economical medium crush for general construction.',
      image: 'assets/category-b-class.webp',
    },
    {
      title: 'Semi Plant Crush | Pan Crush | B Class | 5 mm To 10 mm',
      category: 'b-class',
      detail: 'Fine semi plant crush for flooring and small works.',
      image: 'assets/product-pan-crush.webp',
    },
    {
      title: 'Regular Crush | Adhi Down | C Class | 16 mm To 20 mm',
      category: 'c-class',
      detail: 'Budget crush for boundary walls, paths and non-structural work.',
      image: 'assets/product-adhi-down.webp',
    },
    {
      title: 'Regular Crush | 3 Sutter | C Class | 10 mm To 15 mm',
      category: 'c-class',
      detail: 'Budget medium crush for fills, floors and light concrete.',
      image: 'assets/category-b-class.webp',
    },
    {
      title: 'Regular Crush | Pan Crush | C Class | 5 mm TO 10 mm',
      category: 'c-class',
      detail: 'Fine regular crush for plaster, flooring and finishing works.',
      image: 'assets/product-pan-crush.webp',
    },
    {
      title: 'A Class | Base Course Aggregate | 1 Inch To 2 Inch',
      category: 'road-class-a',
      detail: 'Graded base course aggregate for roads and pavements.',
      image: 'assets/crushed-stone-plant.jpg',
    },
    {
      title: 'A Class | Sub Base | Mix Bajar',
      category: 'road-class-a',
      detail: 'Mixed sub base material for road beds, yards and site development.',
      image: 'assets/category-building.jpg',
    },
    {
      title: 'A Class | Water Bound | 2 Inch To 3 Inch',
      category: 'road-class-a',
      detail: 'Road-grade water bound macadam for base and sub-base layers.',
      image: 'assets/product-water-bound.webp',
    },
    {
      title: 'Plant Stone Dust | A Class | 0.5 mm',
      category: 'road-class-a',
      detail: 'Fine plant stone dust for blinding, paving joints and fills.',
      image: 'assets/conveyor-aggregate.png',
    },
    {
      title: 'B Class | Base Course Aggregate | 1 Inch To 2 Inch',
      category: 'road-class-b',
      detail: 'Economical base course aggregate for access roads and yards.',
      image: 'assets/crushed-stone-plant.jpg',
    },
    {
      title: 'B Class | Sub Base | Mix Bajar',
      category: 'road-class-b',
      detail: 'Economical mixed sub base for road beds and leveling.',
      image: 'assets/category-building.jpg',
    },
    {
      title: 'B Class | Water Bound | 2 Inch To 3 Inch',
      category: 'road-class-b',
      detail: 'Economical water bound material for base and sub-base layers.',
      image: 'assets/product-water-bound.webp',
    },
    {
      title: 'Semi Plant Stone Dust | B Class',
      category: 'road-class-b',
      detail: 'Semi plant stone dust for fills, blinding and paving joints.',
      image: 'assets/conveyor-aggregate.png',
    },
  ];

  /** Cards in the "Shop by Category" section on the home page. */
  protected readonly categories = (['a-class', 'b-class', 'c-class'] as CategorySlug[]).map(
    (slug) => {
      const category = this.findCategory(slug)!;
      const count = this.productsIn(slug).length;
      return {
        title: category.title,
        count: `${count} ${count === 1 ? 'Product' : 'Products'}`,
        image: category.image,
        href: this.categoryHref(slug),
      };
    },
  );

  /** Category whose page is open, or null on the home page. Driven by the URL hash. */
  protected readonly activeSlug = signal<CategorySlug | null>(null);
  /** True while the "all products" shop page (#/shop) is open. */
  protected readonly shopOpen = signal(false);
  protected readonly shopHref = SHOP_HASH;

  /** All products for the shop page, grouped by main category and then by class. */
  protected readonly shopGroups = this.categoryList
    .filter((main) => !main.parent)
    .map((main) => ({
      category: main,
      total: this.productsIn(main.slug).length,
      classes: this.categoryList
        .filter((sub) => sub.parent === main.slug)
        .map((sub) => ({ category: sub, products: this.productsIn(sub.slug) })),
    }));
  protected readonly sortOrder = signal<'default' | 'name-asc' | 'name-desc'>('default');

  protected readonly activeCategory = computed(() => {
    const slug = this.activeSlug();
    return slug ? (this.findCategory(slug) ?? null) : null;
  });

  protected readonly activeParent = computed(() => {
    const parent = this.activeCategory()?.parent;
    return parent ? (this.findCategory(parent) ?? null) : null;
  });

  protected readonly activeSubcategories = computed(() => {
    const slug = this.activeSlug();
    return slug ? this.categoryList.filter((c) => c.parent === slug) : [];
  });

  protected readonly activeProducts = computed(() => {
    const slug = this.activeSlug();
    if (!slug) {
      return [];
    }
    const list = [...this.productsIn(slug)];
    const order = this.sortOrder();
    if (order === 'name-asc') {
      list.sort((a, b) => a.title.localeCompare(b.title));
    } else if (order === 'name-desc') {
      list.sort((a, b) => b.title.localeCompare(a.title));
    }
    return list;
  });

  constructor() {
    if (typeof window !== 'undefined') {
      window.addEventListener('hashchange', () => this.syncWithHash());
      this.syncWithHash();
    }
  }

  protected categoryHref(slug: CategorySlug): string {
    return CATEGORY_PREFIX + slug;
  }

  protected categoryTitle(slug: CategorySlug): string {
    return this.findCategory(slug)?.title ?? '';
  }

  protected productCountLabel(slug: CategorySlug): string {
    const count = this.productsIn(slug).length;
    return `${count} ${count === 1 ? 'Product' : 'Products'}`;
  }

  protected productWhatsappHref(product: Product): string {
    const text = `I need a quote for ${product.title}.`;
    return `https://wa.me/923711626774?text=${encodeURIComponent(text)}`;
  }

  /**
   * Jump straight to the top of a newly opened page. The site scrolls smoothly by default,
   * which could leave a visitor at the bottom of a shorter page, so this jumps instantly and
   * repeats once the new page has rendered.
   */
  private scrollToTop(): void {
    const jump = () => window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    jump();
    setTimeout(jump);
    requestAnimationFrame(() => requestAnimationFrame(jump));
  }

  /** Shop page: jump to a category's section without leaving the page. */
  protected scrollToShopGroup(slug: CategorySlug): void {
    document.getElementById('shop-' + slug)?.scrollIntoView({ behavior: 'smooth' });
  }

  protected setSortOrder(value: string): void {
    if (value === 'name-asc' || value === 'name-desc') {
      this.sortOrder.set(value);
    } else {
      this.sortOrder.set('default');
    }
  }

  private findCategory(slug: CategorySlug): Category | undefined {
    return this.categoryList.find((c) => c.slug === slug);
  }

  /** Products in a category, including those in its subcategories. */
  private productsIn(slug: CategorySlug): Product[] {
    const slugs = new Set<CategorySlug>([slug]);
    this.categoryList.filter((c) => c.parent === slug).forEach((c) => slugs.add(c.slug));
    return this.products.filter((p) => slugs.has(p.category));
  }

  private syncWithHash(): void {
    const hash = window.location.hash;
    const wasOnCategory = this.activeSlug() !== null || this.shopOpen();

    if (hash.replace(/\/$/, '') === SHOP_HASH) {
      this.activeSlug.set(null);
      this.shopOpen.set(true);
      this.closeMobileMenu();
      this.scrollToTop();
      return;
    }
    this.shopOpen.set(false);

    if (hash.startsWith(CATEGORY_PREFIX)) {
      const slug = hash.slice(CATEGORY_PREFIX.length).replace(/\/$/, '') as CategorySlug;
      if (this.findCategory(slug)) {
        if (slug !== this.activeSlug()) {
          this.sortOrder.set('default');
        }
        this.activeSlug.set(slug);
        this.closeMobileMenu();
        this.scrollToTop();
        return;
      }
    }

    this.activeSlug.set(null);

    // Coming back from a category page to a home-page section (e.g. #contact): wait for the
    // home page to render, then scroll to that section.
    if (wasOnCategory) {
      const id = hash.replace(/^#/, '');
      setTimeout(() => {
        const target = id ? document.getElementById(id) : null;
        if (target) {
          target.scrollIntoView();
        } else {
          this.scrollToTop();
        }
      });
    }
  }

  protected toggleMobileMenu(): void {
    this.mobileMenuOpen.update((open) => !open);
  }

  protected closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }
}
