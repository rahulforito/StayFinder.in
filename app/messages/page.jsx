'use client';
import { useState, useEffect } from 'react';
import { sampleMessages, properties, users } from '@/data/properties';
import styles from './page.module.css';

export default function MessagesPage() {
  const [activeThread, setActiveThread] = useState(sampleMessages[0]?.id || null);
  const [newMessage, setNewMessage] = useState('');
  const [threads, setThreads] = useState(sampleMessages);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  const currentThread = threads.find(t => t.id === activeThread);

  const getOtherUser = (thread) => {
    const hostId = thread.participants.find(p => p.startsWith('h'));
    const property = properties.find(p => p.host.id === hostId);
    return property?.host || { name: 'Unknown', avatar: '' };
  };

  const getProperty = (thread) => properties.find(p => p.id === thread.propertyId);

  const sendMessage = (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;
    setThreads(prev => prev.map(t => t.id === activeThread ? {
      ...t,
      messages: [...t.messages, { sender: 'u1', text: newMessage, timestamp: new Date().toISOString() }]
    } : t));
    setNewMessage('');
  };

  const formatTime = (ts) => {
    const d = new Date(ts);
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.layout}>
          {/* Thread List */}
          <div className={styles.threadList}>
            <h2 className={styles.title}>Messages</h2>
            {threads.map(thread => {
              const other = getOtherUser(thread);
              const lastMsg = thread.messages[thread.messages.length - 1];
              const prop = getProperty(thread);
              return (
                <button key={thread.id} className={`${styles.threadItem} ${activeThread === thread.id ? styles.threadActive : ''}`} onClick={() => setActiveThread(thread.id)}>
                  <img src={other.avatar} alt={other.name} className={styles.threadAvatar} />
                  <div className={styles.threadInfo}>
                    <div className={styles.threadTop}>
                      <strong>{other.name}</strong>
                      <small>{formatTime(lastMsg.timestamp)}</small>
                    </div>
                    <p className={styles.threadPreview}>{lastMsg.text}</p>
                    <small className={styles.threadProperty}>{prop?.title}</small>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Chat Area */}
          <div className={styles.chatArea}>
            {currentThread ? (
              <>
                <div className={styles.chatHeader}>
                  <img src={getOtherUser(currentThread).avatar} alt="" className={styles.chatAvatar} />
                  <div>
                    <strong>{getOtherUser(currentThread).name}</strong>
                    <small>{getProperty(currentThread)?.title}</small>
                  </div>
                </div>
                <div className={styles.chatMessages}>
                  {currentThread.messages.map((msg, i) => (
                    <div key={i} className={`${styles.message} ${msg.sender === 'u1' ? styles.messageSent : styles.messageReceived}`}>
                      <div className={styles.messageBubble}>
                        <p>{msg.text}</p>
                        <small>{formatTime(msg.timestamp)}</small>
                      </div>
                    </div>
                  ))}
                </div>
                <form className={styles.chatInput} onSubmit={sendMessage}>
                  <input type="text" placeholder="Type a message..." value={newMessage} onChange={(e) => setNewMessage(e.target.value)} className={styles.messageInput} />
                  <button type="submit" className={styles.sendBtn}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>
                  </button>
                </form>
              </>
            ) : (
              <div className={styles.emptyChat}>
                <p>Select a conversation to start messaging</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
