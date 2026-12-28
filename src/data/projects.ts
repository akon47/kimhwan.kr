import type { Localized, Messages } from '@/i18n';

export type ProjectKind = 'desktop' | 'web' | 'library';

export interface ProjectLink {
  /** Key of the button label in the `projects.links` texts. */
  readonly kind: keyof Messages['projects']['links'];
  readonly url: string;
}

export interface Project {
  readonly title: string;
  readonly summary: Localized;
  readonly kind: ProjectKind;
  /** Where a visitor can try it: a live site, a download page or a package registry. */
  readonly primaryLink?: ProjectLink;
  readonly githubUrls: readonly string[];
  readonly tags: readonly string[];
}

/** In the order the filter buttons are shown. Labels are in the `projects.kinds` texts. */
export const projectKinds: readonly ProjectKind[] = ['desktop', 'web', 'library'];

/** Newest first. The first few are shown on the home page. */
export const projects: readonly Project[] = [
  {
    title: 'agentprobe',
    summary: {
      en: 'One Windows exe that lets an AI coding agent debug and test another Windows PC on your network. Run it on the PC with the problem, press Enter to allow, and the agent runs commands there from your PC. No SSH, no install and no open ports on the tested PC; it dials out over an encrypted connection. Works from any agent that can run a shell command, and also as an MCP server.',
      ko: 'AI 코딩 에이전트가 같은 네트워크의 다른 Windows PC를 디버깅하고 테스트하게 해 주는 실행 파일 하나짜리 도구입니다. 문제가 있는 PC에서 실행하고 Enter 로 허용하면, 개발 PC의 에이전트가 그 PC에서 명령을 실행합니다. 테스트할 PC에는 SSH 도, 설치도, 열린 포트도 필요 없고 암호화된 연결로 그쪽에서 먼저 접속합니다. 셸 명령을 실행할 수 있는 에이전트라면 무엇이든 쓸 수 있고, MCP 서버로도 동작합니다.',
    },
    kind: 'desktop',
    primaryLink: { kind: 'download', url: 'https://github.com/akon47/agentprobe/releases/latest' },
    githubUrls: ['https://github.com/akon47/agentprobe'],
    tags: ['C#', '.NET 10', 'Native AOT', 'AI Agent', 'MCP', 'Claude Code'],
  },
  {
    title: 'File Share',
    summary: {
      en: 'Browser-to-browser file sharing over WebRTC: devices on the same network show up automatically, and anyone else gets a link, a QR code or a 6-digit code. Files never touch the server. Passwords are verified peer-to-peer, large files stream straight to disk, and a dropped connection resumes where it stopped.',
      ko: 'WebRTC 로 브라우저끼리 파일을 직접 보내는 서비스입니다. 같은 네트워크의 기기는 자동으로 보이고, 다른 곳에 있는 사람에게는 링크·QR·6자리 코드로 보냅니다. 파일은 서버를 거치지 않고, 비밀번호도 기기끼리 확인합니다. 큰 파일은 디스크로 바로 저장하고, 연결이 끊기면 끊긴 곳부터 이어 받습니다.',
    },
    kind: 'web',
    primaryLink: { kind: 'visit', url: 'https://fileshare.kimhwan.com/' },
    githubUrls: ['https://github.com/akon47/file-share'],
    tags: ['Vue3', 'TypeScript', 'Node.js', 'WebRTC', 'WebSocket', 'Docker', 'Jenkins'],
  },
  {
    title: 'Claude Account Switcher',
    summary: {
      en: 'A Windows system-tray app that switches between multiple Claude Code (CLI) accounts with one click and runs them concurrently in isolated sessions. Supports 14 UI languages and ships with an auto-updating installer, also available via winget.',
      ko: '여러 Claude Code(CLI) 계정을 클릭 한 번으로 전환하고, 세션을 분리해 동시에 실행할 수 있는 Windows 트레이 앱입니다. UI 는 14개 언어를 지원하고, 자동 업데이트되는 설치 파일과 winget 으로 배포합니다.',
    },
    kind: 'desktop',
    primaryLink: { kind: 'download', url: 'https://github.com/akon47/claude-account-switcher-windows/releases/latest' },
    githubUrls: ['https://github.com/akon47/claude-account-switcher-windows'],
    tags: ['C#', 'WPF', '.NET 10', 'Claude Code', 'System Tray', 'winget'],
  },
  {
    title: 'NvChat',
    summary: {
      en: 'A Windows desktop app to chat with the free LLMs on build.nvidia.com. Streaming chat, saved conversations, live markdown/code rendering, reasoning display, image attachments and in-app auto-update, shipped as a single .exe.',
      ko: 'build.nvidia.com 의 무료 LLM 과 대화하는 Windows 데스크톱 앱입니다. 스트리밍 채팅, 대화 저장, 실시간 마크다운·코드 렌더링, 추론 과정 표시, 이미지 첨부, 앱 내 자동 업데이트를 지원하고, .exe 파일 하나로 배포합니다.',
    },
    kind: 'desktop',
    primaryLink: { kind: 'download', url: 'https://github.com/akon47/NvChat/releases/latest' },
    githubUrls: ['https://github.com/akon47/NvChat'],
    tags: ['C#', 'WPF', '.NET 10', 'LLM', 'NVIDIA NIM'],
  },
  {
    title: 'NetThrottle',
    summary: {
      en: 'A Windows desktop app that rate-limits per-process network bandwidth, with separate download and upload caps for each application. IPv4 and IPv6 traffic is shaped at the network layer using WinDivert, delaying packets instead of dropping them.',
      ko: '프로세스별로 네트워크 대역폭을 제한하는 Windows 데스크톱 앱입니다. 앱마다 다운로드·업로드 한도를 따로 걸 수 있고, WinDivert 로 네트워크 계층에서 IPv4·IPv6 패킷을 버리지 않고 지연시켜 속도를 조절합니다.',
    },
    kind: 'desktop',
    primaryLink: { kind: 'download', url: 'https://github.com/akon47/NetThrottle/releases/latest' },
    githubUrls: ['https://github.com/akon47/NetThrottle'],
    tags: ['C#', 'WPF', '.NET 10', 'WinDivert', 'Network'],
  },
  {
    title: "Hwan'Story",
    summary: {
      en: 'Blog Service Frontend/Backend Project.',
      ko: '블로그 서비스 프론트엔드·백엔드 프로젝트입니다.',
    },
    kind: 'web',
    primaryLink: { kind: 'visit', url: 'https://hwanstory.kr/' },
    githubUrls: ['https://github.com/akon47/hwanstory', 'https://github.com/akon47/hwans-api-server'],
    tags: ['Vue3', 'Spring Framework', 'Docker', 'MySQL', 'Redis', 'Jenkins', 'REST API'],
  },
  {
    title: 'Hwanscord',
    summary: {
      en: 'The hwanscord project is a Discord-like toy project. It has chatting, voice chat, and screen sharing functions between logged in users.',
      ko: '디스코드를 본떠 만든 토이 프로젝트입니다. 로그인한 사용자끼리 채팅, 음성 대화, 화면 공유를 할 수 있습니다.',
    },
    kind: 'web',
    primaryLink: { kind: 'visit', url: 'https://hwanscord.kimhwan.com/' },
    githubUrls: ['https://github.com/akon47/hwanscord-frontend', 'https://github.com/akon47/hwanscord-backend'],
    tags: ['Vue3', 'NodeJS', 'WebSocket', 'WebRTC', 'MongoDB', 'Docker', 'Docker-Compose'],
  },
  {
    title: 'ShootGame',
    summary: {
      en: 'Can I make a game using Canvas in HTML5? A web game project I created out of curiosity. You can play multi-play games with multiple people using a web socket.',
      ko: 'HTML5 Canvas 로 게임을 만들 수 있을까? 하는 호기심에서 만든 웹 게임입니다. 웹소켓으로 여러 명이 함께 즐기는 멀티플레이를 지원합니다.',
    },
    kind: 'web',
    primaryLink: { kind: 'play', url: 'https://shootgame.kimhwan.com/' },
    githubUrls: ['https://github.com/akon47/shoot_game', 'https://github.com/akon47/shoot_game_server'],
    tags: ['HTML5', 'Canvas', 'JavaScript', 'NodeJS', 'WebSocket', 'Game'],
  },
  {
    title: 'VisitCounter',
    summary: {
      en: 'The visit-counter project was created because I wanted to count the number of visitors to a specific page. There is an open source project called hits, but there is a problem that the hits value continuously increases when refreshed because there is no handling of duplicate IPs, so I created it myself.',
      ko: '특정 페이지의 방문자 수를 세고 싶어서 만든 프로젝트입니다. hits 라는 오픈소스가 있지만 중복 IP 처리가 없어 새로고침할 때마다 숫자가 올라가서 직접 만들었습니다.',
    },
    kind: 'web',
    primaryLink: { kind: 'visit', url: 'https://counter.kimhwan.com/' },
    githubUrls: ['https://github.com/akon47/visit-counter'],
    tags: ['TypeScript', 'Hono', 'SQLite', 'Docker', 'Jenkins'],
  },
  {
    title: 'Screen Share',
    summary: {
      en: 'Share your screen from the browser in one click, with no install. Video goes peer-to-peer over WebRTC to several viewers at once, with chat, reactions and drawing on the shared screen. Phones and tablets can watch too.',
      ko: '설치 없이 브라우저에서 클릭 한 번으로 화면을 공유하는 서비스입니다. 화면은 WebRTC 로 여러 사람에게 직접 전송되고, 채팅·이모지 반응·화면 위 그리기를 지원합니다. 휴대폰과 태블릿에서도 볼 수 있습니다.',
    },
    kind: 'web',
    primaryLink: { kind: 'visit', url: 'https://screenshare.kimhwan.com/' },
    githubUrls: ['https://github.com/akon47/screen-share', 'https://github.com/akon47/screen-share-server'],
    tags: ['Vue3', 'Spring Framework', 'WebSocket', 'WebRTC', 'MySQL', 'Redis', 'Docker', 'Jenkins'],
  },
  {
    title: 'ScreenRecorder',
    summary: {
      en: 'A small Windows screen recorder: press record, press stop, get an MP4 or a GIF. Supports H.264/H.265/AV1 with hardware encoding (NVENC, Quick Sync, AMF), region/window/display capture, hotkeys and signed in-app updates. Also available via winget.',
      ko: '컴퓨터 화면과 소리를 녹화해 MP4 나 GIF 로 저장하는 작은 Windows 프로그램입니다. H.264·H.265·AV1 과 하드웨어 인코딩(NVENC, Quick Sync, AMF), 영역·창·디스플레이 캡처, 단축키, 서명을 확인하는 자동 업데이트를 지원하고, winget 으로도 설치할 수 있습니다.',
    },
    kind: 'desktop',
    primaryLink: { kind: 'download', url: 'https://github.com/akon47/ScreenRecorder/releases/' },
    githubUrls: ['https://github.com/akon47/ScreenRecorder'],
    tags: ['C#', 'WPF', '.NET 10', 'FFMPEG', 'DirectX', 'winget'],
  },
  {
    title: 'ToneGenerator',
    summary: {
      en: 'A tone generator for testing audio equipment or whenever a constant signal is needed. Plays sine, square, triangle and sawtooth waves, or your own waveform from a file, from 1 Hz to 20,000 Hz.',
      ko: '오디오 장비를 테스트하거나 일정한 신호음이 필요할 때 쓰는 톤 발생기입니다. 사인·사각·삼각·톱니파와 파일로 불러온 파형을 1Hz 부터 20,000Hz 까지 낼 수 있습니다.',
    },
    kind: 'desktop',
    primaryLink: { kind: 'download', url: 'https://github.com/akon47/ToneGenerator/releases' },
    githubUrls: ['https://github.com/akon47/ToneGenerator'],
    tags: ['C#', 'WPF', '.NET 10', 'Audio'],
  },
  {
    title: 'SimpleTCP',
    summary: {
      en: 'A simple-to-use TCP server and client library, with a packet server that keeps message boundaries and a small HTTP server.',
      ko: '간단하게 쓸 수 있는 TCP 서버·클라이언트 라이브러리입니다. 보낸 단위 그대로 받는 패킷 서버와 작은 HTTP 서버도 들어 있습니다.',
    },
    kind: 'library',
    primaryLink: { kind: 'nuget', url: 'https://www.nuget.org/packages/SimpleTcpLib/' },
    githubUrls: ['https://github.com/akon47/SimpleTcp'],
    tags: ['C#', '.NET Standard 2.0', 'Nuget'],
  },
];

/** Tags ordered by how many projects use them (ties keep first-seen order). */
export function tagUsage(list: readonly Project[] = projects): { tag: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const project of list) {
    for (const tag of project.tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return [...counts].map(([tag, count]) => ({ tag, count })).sort((a, b) => b.count - a.count);
}
