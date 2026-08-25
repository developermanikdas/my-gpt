"use client";

import styles from "./sidebar.module.css";
import { FolderClosed, Search, MessageCirclePlus } from "lucide-react";

export default function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      {/* Top Section */}
      <div className={styles.top}>
        <div className={styles.logo} role="button" tabIndex={0}>
          ChatGPT
        </div>
        <div className={styles.topRight}>
          <div className={styles.icon} title="Search">
            <Search size={18} />
          </div>
          <div
            className={styles.icon}
            title="New Chat"
            // onClick={onNewChat}
            role="button"
            tabIndex={0}
          >
            <MessageCirclePlus size={18} />
          </div>
        </div>
      </div>

      {/* Projects Section */}
      <div className={styles.section}>
        <div className={styles.sectionTitle}>Projects</div>
        <div className={styles.itemList}>
          <div className={styles.item}>
            <span className={styles.icon}>
              <FolderClosed size={16} />
            </span>
            Project 1
          </div>
          <div className={styles.item}>
            <span className={styles.icon}>
              <FolderClosed size={16} />
            </span>
            Project 2
          </div>
          <div className={styles.item}>
            <span className={styles.icon}>
              <FolderClosed size={16} />
            </span>
            Project 3
          </div>
          <div className={styles.item}>
            <span className={styles.icon}>
              <FolderClosed size={16} />
            </span>
            Project 4
          </div>
        </div>
      </div>

      {/* Chats Section */}
      <div className={styles.section}>
        <div className={styles.sectionTitle}>Chats</div>
        <div className={styles.itemList}>
          <div className={`${styles.item}`} role="button" tabIndex={0}>
            <span className={styles.truncateText}>Chat 1</span>
          </div>
          <div className={`${styles.item}`} role="button" tabIndex={0}>
            <span className={styles.truncateText}>Chat 2</span>
          </div>
          <div className={`${styles.item}`} role="button" tabIndex={0}>
            <span className={styles.truncateText}>Chat 3</span>
          </div>
        </div>
      </div>

      {/* Footer / Profile Section */}
      <div className={styles.sidebarFooter}>
        <div className={styles.profileImage}>M</div>
        <div className={styles.info}>
          <div className={styles.name}>Manik</div>
          <div className={styles.plan}>Plus</div>
        </div>
      </div>
    </aside>
  );
}
