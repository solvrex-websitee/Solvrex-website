import Image from "next/image";
import Link from "next/link";
import { Abril_Fatface, Noto_Serif } from "next/font/google";
import styles from "./BlogCard.module.css";

const titleFont = Abril_Fatface({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-title",
});

const bodyFont = Noto_Serif({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-body",
});

export interface BlogCardProps {
  title: string;
  category: string;
  excerpt: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
  readTime: string;
  sections: number;
  priority?: boolean;
}

const Icon = ({ children }: { children: React.ReactNode }) => (
  <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
    {children}
  </svg>
);

export default function BlogCard({
  title,
  category,
  excerpt,
  href,
  imageSrc,
  imageAlt,
  readTime,
  sections,
  priority = false,
}: BlogCardProps) {
  return (
    <article className={`${styles.blogCard} ${titleFont.variable} ${bodyFont.variable}`}>
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        sizes="(max-width: 550px) 100vw, 550px"
        className={styles.photo}
        priority={priority}
      />
      <div className={styles.colorOverlay} aria-hidden="true" />
      <div className={styles.gradientOverlay} aria-hidden="true" />

      <div className={styles.titleContent}>
        <h2 className={styles.title}>
          <Link href={href}>{title}</Link>
        </h2>
        <p className={styles.intro}>{category}</p>
      </div>

      <div className={styles.cardInfo}>
        <p>{excerpt}</p>
        <Link href={href} className={styles.cta}>
          Read full blog <span aria-hidden="true">→</span>
        </Link>
      </div>

      <div className={styles.utilityInfo}>
        <ul className={styles.utilityList}>
          <li>
            <Icon>
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l3 2" />
            </Icon>
            {readTime}
          </li>
          <li>
            <Icon>
              <path d="M3 12V4h8l10 10-8 8z" />
              <circle cx="7.5" cy="8.5" r="1" />
            </Icon>
            {category}
          </li>
          <li>
            <Icon>
              <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />
            </Icon>
            {sections} sections
          </li>
        </ul>
      </div>
    </article>
  );
}
