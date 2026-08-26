"use client";

import { useEffect, useRef, useState } from "react";
import { Copy, Check, Sparkles, User } from "lucide-react";
import styles from "./chatMessages.module.css";

import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import 'highlight.js/styles/github-dark.css';

export default function ChatMessages({ chats = [], loading = false }) {
  const scrollRef = useRef(null);
  const [copiedIndex, setCopiedIndex] = useState(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chats, loading]);

  const handleCopy = async (text, index) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    } catch (err) {
      console.error("Failed to copy text:", err);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.messagesList}>
        {chats.map((chat, index) => {
          const isUser = chat.role === "user";

          return (
            <div
              key={index}
              className={`${styles.messageRow} ${isUser ? styles.userRow : styles.assistantRow
                }`}
            >
              {/* Avatar for Assistant */}
              {/* {!isUser && (
                <div className={styles.assistantAvatar}>
                  <Sparkles size={16} />
                </div>
              )} */}

              {/* Message Content */}
              <div className={styles.messageContentWrapper}>
                <div
                  className={`${styles.messageBubble} ${isUser ? styles.userBubble : styles.assistantBubble
                    }`}
                >
                  <div className={styles.messageText}>
                    <Markdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeHighlight]}>
                      {chat.content}
                    </Markdown>
                  </div>
                </div>

                {/* Copy action button */}
                <div className={styles.messageActions}>
                  <button
                    type="button"
                    onClick={() => handleCopy(chat.content, index)}
                    className={styles.copyBtn}
                    title="Copy message"
                  >
                    {copiedIndex === index ? (
                      <>
                        <Check size={13} />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={13} />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Avatar for User
              {isUser && (
                <div className={styles.userAvatar}>
                  <User size={15} />
                </div>
              )} */}
            </div>
          );
        })}

        {/* Loading Indicator */}
        {loading && (
          <div className={`${styles.messageRow} ${styles.assistantRow}`}>
            <div className={`${styles.assistantAvatar} ${styles.loadingAvatar}`}>
              <Sparkles size={16} />
            </div>
            <div className={styles.messageContentWrapper}>
              <div className={`${styles.messageBubble} ${styles.assistantBubble}`}>
                <div className={styles.typingIndicator}>
                  <span className={styles.dot} />
                  <span className={styles.dot} />
                  <span className={styles.dot} />
                </div>
              </div>
            </div>
          </div>
        )}

        <div ref={scrollRef} className={styles.scrollAnchor} />
      </div>
    </div>
  );
}
