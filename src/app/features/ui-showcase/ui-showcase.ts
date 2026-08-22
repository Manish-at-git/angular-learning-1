import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

// Form Components
import { InputComponent } from '../../shared/components/ui/input/input';
import { PasswordInputComponent } from '../../shared/components/ui/password-input/password-input';
import { SelectComponent, SelectOption } from '../../shared/components/ui/select/select';
import { CheckboxComponent } from '../../shared/components/ui/checkbox/checkbox';
import { RadioComponent, RadioOption } from '../../shared/components/ui/radio/radio';
import { SwitchComponent } from '../../shared/components/ui/switch/switch';
import { TextareaComponent } from '../../shared/components/ui/textarea/textarea';
import { SearchBarComponent } from '../../shared/components/ui/search-bar/search-bar';
import { FileUploadComponent } from '../../shared/components/ui/file-upload/file-upload';

// Feedback & Overlay Components
import { ButtonComponent } from '../../shared/components/ui/button/button';
import { BadgeComponent } from '../../shared/components/ui/badge/badge';
import { AvatarComponent } from '../../shared/components/ui/avatar/avatar';
import { DividerComponent } from '../../shared/components/ui/divider/divider';
import { SpinnerComponent } from '../../shared/components/ui/spinner/spinner';
import { SkeletonComponent } from '../../shared/components/ui/skeleton/skeleton';
import { ProgressComponent } from '../../shared/components/ui/progress/progress';
import { AlertComponent } from '../../shared/components/ui/alert/alert';
import { ModalComponent } from '../../shared/components/ui/modal/modal';
import { ToastService } from '../../shared/components/ui/toast/toast.service';

// Data Display Components
import { CardComponent } from '../../shared/components/ui/card/card';
import { StatCardComponent } from '../../shared/components/ui/stat-card/stat-card';
import { AccordionComponent, AccordionItem } from '../../shared/components/ui/accordion/accordion';
import { EmptyStateComponent } from '../../shared/components/ui/empty-state/empty-state';
import { TableComponent, TableColumn } from '../../shared/components/ui/table/table';

// Layout Components
import { NavbarComponent } from '../../shared/components/layout/navbar/navbar';
import { SidebarComponent } from '../../shared/components/layout/sidebar/sidebar';
import { BreadcrumbsComponent, BreadcrumbItem } from '../../shared/components/layout/breadcrumbs/breadcrumbs';
import { TabsComponent, TabItem } from '../../shared/components/layout/tabs/tabs';
import { PaginationComponent } from '../../shared/components/layout/pagination/pagination';
import { FooterComponent } from '../../shared/components/layout/footer/footer';

@Component({
  selector: 'app-ui-showcase',
  imports: [
    RouterLink,
    InputComponent,
    PasswordInputComponent,
    SelectComponent,
    CheckboxComponent,
    RadioComponent,
    SwitchComponent,
    TextareaComponent,
    SearchBarComponent,
    FileUploadComponent,
    ButtonComponent,
    BadgeComponent,
    AvatarComponent,
    DividerComponent,
    SpinnerComponent,
    SkeletonComponent,
    ProgressComponent,
    AlertComponent,
    ModalComponent,
    CardComponent,
    StatCardComponent,
    AccordionComponent,
    EmptyStateComponent,
    TableComponent,
    NavbarComponent,
    SidebarComponent,
    BreadcrumbsComponent,
    TabsComponent,
    PaginationComponent,
    FooterComponent,
  ],
  templateUrl: './ui-showcase.html',
  styleUrl: './ui-showcase.css',
})
export class UiShowcaseComponent {
  private toastService = inject(ToastService);

  // Active showcase tab
  activeCategory = signal<string>('forms');

  categoryTabs: TabItem[] = [
    { id: 'forms', label: '1. Form Controls' },
    { id: 'display', label: '2. Data Display' },
    { id: 'feedback', label: '3. Feedback & Overlays' },
    { id: 'layout', label: '4. Layout & Navigation' },
  ];

  // Forms state
  textValue = signal<string>('Alex Johnson');
  passwordValue = signal<string>('Secret123!');
  categoryValue = signal<string>('electronics');
  textareaValue = signal<string>('Special delivery instructions: Leave at the front porch.');
  searchQuery = signal<string>('Wireless Noise-Cancelling Headphones');
  rememberMeValue = signal<boolean>(true);
  notificationsEnabled = signal<boolean>(true);
  shippingMethod = signal<string>('standard');
  isDisabled = signal<boolean>(false);
  hasError = signal<boolean>(false);

  // Modal State
  isModalOpen = signal<boolean>(false);
  isSidebarOpen = signal<boolean>(false);

  // Progress & Pagination state
  progressValue = signal<number>(68);
  currentPage = signal<number>(1);

  // Sample Options
  categoryOptions: SelectOption[] = [
    { label: 'Smartphones & Tablets', value: 'electronics' },
    { label: 'Audio & Headphones', value: 'audio' },
    { label: 'Fashion & Apparel', value: 'clothing' },
    { label: 'Home & Kitchen', value: 'home' },
  ];

  shippingOptions: RadioOption[] = [
    { label: 'Standard Delivery', value: 'standard', description: '3-5 business days', badge: 'FREE' },
    { label: 'Express Priority', value: 'express', description: '24 hours', badge: '$9.99' },
    { label: 'Same Day Courier', value: 'sameday', description: 'Within today', badge: '$19.99' },
  ];

  breadcrumbItems: BreadcrumbItem[] = [
    { label: 'Shop', url: '/' },
    { label: 'Electronics', url: '/' },
    { label: 'Wireless Headphones' },
  ];

  // Tab Demo States
  selectedFilterTab = signal<string>('all');
  filterTabs: TabItem[] = [
    { id: 'all', label: 'All Products', count: 48 },
    { id: 'sale', label: 'On Sale', count: 12 },
    { id: 'top', label: 'Top Rated', count: 8 },
    { id: 'new', label: 'New Arrivals', count: 15 },
  ];

  authTabDemo = signal<string>('login');
  authTabs: TabItem[] = [
    { id: 'login', label: 'Sign In' },
    { id: 'register', label: 'Create Account' },
  ];

  accordionItems: AccordionItem[] = [
    {
      id: 'faq-1',
      title: 'What is QuickStore client-side persistence?',
      content: 'All cart items, wishlist records, and mock user sessions are stored inside IndexedDB locally in your browser.',
    },
    {
      id: 'faq-2',
      title: 'How do Signals compare to React useState?',
      content: 'Signals provide fine-grained reactivity. Only components or templates reading the signal re-render, eliminating unnecessary tree reconciliations.',
    },
    {
      id: 'faq-3',
      title: 'What is two-way model() binding in Angular?',
      content: 'model() creates a writable signal that accepts incoming values from a parent and automatically emits change events back using the [(prop)] syntax.',
    },
  ];

  tableColumns: TableColumn[] = [
    { key: 'id', header: 'Order ID', width: '100px' },
    { key: 'customer', header: 'Customer' },
    { key: 'total', header: 'Total', align: 'right' },
    { key: 'status', header: 'Status', align: 'center' },
  ];

  tableData = [
    { id: '#ORD-9821', customer: 'Sarah Connor', total: '$149.99', status: 'Delivered' },
    { id: '#ORD-9822', customer: 'Alex Johnson', total: '$89.50', status: 'Shipped' },
    { id: '#ORD-9823', customer: 'Michael Scott', total: '$420.00', status: 'Processing' },
    { id: '#ORD-9824', customer: 'Bruce Wayne', total: '$1,299.00', status: 'Delivered' },
  ];

  // Toast triggers
  showSuccessToast() {
    this.toastService.success('Order Placed Successfully!', 'Confirmation email sent with order tracking.');
  }

  showErrorToast() {
    this.toastService.error('Payment Failed', 'Invalid card security code (CVC). Please try again.');
  }

  showInfoToast() {
    this.toastService.info('Wishlist Updated', 'Product added to your saved wishlist.');
  }

  showWarningToast() {
    this.toastService.warning('Low Stock Alert', 'Only 2 items left in stock for this color variant.');
  }

  toggleDisabled() {
    this.isDisabled.update((val) => !val);
  }

  toggleError() {
    this.hasError.update((val) => !val);
  }

  resetAll() {
    this.textValue.set('');
    this.passwordValue.set('');
    this.categoryValue.set('');
    this.textareaValue.set('');
    this.searchQuery.set('');
    this.rememberMeValue.set(false);
    this.notificationsEnabled.set(false);
    this.shippingMethod.set('standard');
    this.progressValue.set(0);
  }
}
