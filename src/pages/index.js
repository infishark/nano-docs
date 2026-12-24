import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import styles from './index.module.css';

export default function Home() {
  const quickLinks = [
    {
      title: 'Basics',
      to: '/docs/basics/getting-started',
      description:
        'Get your BLEShark Nano set up, understand charging, and learn how firmware updates work.',
    },
    {
      title: 'Shiver',
      to: '/docs/shiver/overview',
      description:
        'Link multiple Nanos into a shared mesh to run commands, sync files, and coordinate across paired devices.',
    },
    {
      title: 'Pentesting',
      to: '/docs/pentesting/blespam',
      description:
        'Wi-Fi and Bluetooth tools: BLE and AP spam, deauth, handshake capture, evil portals, and more.',
    },
    {
      title: 'Infrared',
      to: '/docs/infrared/remote',
      description:
        'Capture and emulate IR remotes used in TVs, sound systems, and more.',
    },
    {
      title: 'Apps',
      to: '/docs/apps/mini-keypad',
      description:
        'Built-in apps: Mini Keypad, Scroller, TxtViewer, Stopwatch, Timer, and more.',
    },
    {
      title: 'Bad-BT',
      to: '/docs/bad-bt',
      description:
        'Emulate a Bluetooth keyboard and run DuckyScript payloads, with an on-device editor.',
    },
    {
      title: 'Games',
      to: '/docs/games',
      description:
        'Flappy Bird, Invaders, Pong, Breakout, T-Rex, Racing, and more.',
    },
    {
      title: 'SDK & CLI',
      to: '/docs/sdk',
      description:
        'Drive the Nano from your computer over USB with the open-source infishark CLI.',
    },
    {
      title: 'Developers',
      to: '/docs/developers/captive-portal',
      description:
        'Information for developers who want to build custom captive portals for the Nano.',
    },
    {
      title: 'Misc',
      to: '/docs/misc/emergency-mode',
      description:
        'Everything else: Emergency Mode, Shortcut Guide, Screensaver, and more.',
    },
    {
      title: 'Settings',
      to: '/docs/settings',
      description:
        'Edit settings on-device with Config -> Settings, or manage files with Config -> Transfer.',
    },
  ];

  return (
    <Layout
      title="Homepage"
      description="Official BLEShark Nano documentation"
    >
      <main className={styles.page}>
        <section className={styles.hero}>
          <p className={styles.kicker}>Documentation</p>
          <h1 className={styles.heroTitle}>
            BLEShark <span>Nano</span>
          </h1>
          <p className={styles.heroSubtitle}>
            Official guides for setup, firmware, Shiver, wireless tools, and the SDK.
          </p>
          <div className={styles.actions}>
            <Link className={styles.primaryButton} to="/docs/basics/getting-started">
              Get started
            </Link>
            <Link className={styles.textLink} to="/docs/sdk">
              SDK overview ↗
            </Link>
          </div>
        </section>

        <section className={styles.topics}>
          <div className={styles.topicsHeader}>
            <h2>Browse the docs</h2>
            <p>Pick a section, or start with first-time setup.</p>
          </div>
          <div className={styles.quickLinks}>
            {quickLinks.map(({ title, to, description }) => (
              <Link key={to} to={to} className={styles.linkCard}>
                <div className={styles.cardHeader}>
                  <h3 className={styles.cardTitle}>{title}</h3>
                  <span className={styles.cardArrow} aria-hidden="true">
                    ↗
                  </span>
                </div>
                <p className={styles.cardDesc}>{description}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className={styles.elsewhere}>
          <a
            href="https://infishark.com"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.elsewhereLink}
          >
            Visit website ↗
          </a>
          <a
            href="https://github.com/infishark"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.elsewhereLink}
          >
            GitHub ↗
          </a>
          <a
            href="https://infishark.com/discord"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.elsewhereLink}
          >
            Discord ↗
          </a>
        </section>
      </main>
    </Layout>
  );
}
