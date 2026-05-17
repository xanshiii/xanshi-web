const KERNEL_PREFIXES = [
  'systemd[1]',
  'NetworkManager[842]',
  'xanshi-node[1]',
  'kernel',
  'rpm-ostree',
  'sshd[1204]',
  'pipewire',
  'fwupd',
] as const

const OK_MESSAGES = [
  'Started Network Time Synchronization',
  'Started User Manager for UID 1000',
  'Reached target Graphical Interface',
  'Started OpenSSH server daemon',
  'Mounted /sys/fs/bazzite/state',
  'Finished Load Kernel Modules',
  'Started PipeWire Multimedia Service',
] as const

const NET_INTERFACES = ['wlan0', 'enp3s0', 'tailscale0', 'lo'] as const

function randomItem<T>(items: readonly T[]): T {
  return items[Math.floor(Math.random() * items.length)]!
}

function randomOctet(): number {
  return Math.floor(Math.random() * 254) + 1
}

function randomIpv4(): string {
  return `10.0.${randomOctet()}.${randomOctet()}`
}

function padKernelTime(): string {
  const seconds = (Math.random() * 12 + 0.1).toFixed(6)
  return seconds.padStart(10, ' ')
}

function systemdOk(): string {
  return `[ OK ] ${randomItem(OK_MESSAGES)}`
}

function kernelLine(): string {
  const time = padKernelTime()
  const source = randomItem(KERNEL_PREFIXES)
  const messages = [
    `${source}: link up mtu=1500 qdisc=fq_codel`,
    `${source}: peer handshake ok latency=${Math.floor(Math.random() * 8) + 1}ms`,
    `${source}: ostree deployment locked (bazzite:stable)`,
    `${source}: sync delta=0 objects=0`,
    `${source}: thermal zone 0 nominal 42°C`,
    `${source}: resume from suspend skipped — lid closed`,
  ]
  return `[    ${time}] ${randomItem(messages)}`
}

function networkPacket(): string {
  const iface = randomItem(NET_INTERFACES)
  const len = [64, 128, 512, 1420][Math.floor(Math.random() * 4)]!
  const proto = randomItem(['icmp', 'tcp', 'udp', 'tls'])
  return `${iface}: RX len=${len} proto=${proto} src=${randomIpv4()} dst=${randomIpv4()}`
}

function nodeStatus(): string {
  const statuses = [
    'xanshi@local: heartbeat ok uptime=4d02h',
    'xanshi@local: index sync complete shards=12',
    'xanshi@local: dns resolve xanshi.net → 127.0.0.1',
    'xanshi@local: gpg-agent socket ready',
    'xanshi@local: flatpak session portal active',
  ]
  return randomItem(statuses)
}

function bootFragment(): string {
  const fragments = [
    'Initializing machine ID from random generator',
    'Started Remount Root and Kernel File Systems',
    'Listening on systemd-userdbd.socket',
    'Condition check resulted in Secure Boot being skipped',
    'bazzite: immutable base verified',
  ]
  return randomItem(fragments)
}

const GENERATORS = [systemdOk, kernelLine, networkPacket, nodeStatus, bootFragment] as const

export function createLogLine(): string {
  return randomItem(GENERATORS)()
}

export function createInitialLines(count: number): string[] {
  return Array.from({ length: count }, () => createLogLine())
}
