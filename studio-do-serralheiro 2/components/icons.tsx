// Fix: Added SVG icon components.
import React from 'react';

const Icon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="w-6 h-6"
    {...props}
  >
    {props.children}
  </svg>
);

export const LockIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <Icon {...props}>
        <path fillRule="evenodd" d="M12 1.5a5.25 5.25 0 00-5.25 5.25v3a3 3 0 00-3 3v6.75a3 3 0 003 3h10.5a3 3 0 003-3v-6.75a3 3 0 00-3-3v-3A5.25 5.25 0 0012 1.5zm-3.75 5.25v3h7.5v-3a3.75 3.75 0 00-7.5 0z" clipRule="evenodd" />
    </Icon>
);

export const WrenchIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <Icon {...props}>
        <path fillRule="evenodd" d="M11.025 2.295a.75.75 0 01.75.215l3.525 3.525a.75.75 0 010 1.06l-6.06 6.061a3.752 3.752 0 01-5.304-5.304l6.06-6.061a.75.75 0 011.03-.02z" clipRule="evenodd" />
        <path fillRule="evenodd" d="M12.235 11.235a.75.75 0 011.06 0l4.283 4.282a3.75 3.75 0 01-5.304 5.304l-4.282-4.283a.75.75 0 010-1.06l4.243-4.243z" clipRule="evenodd" />
    </Icon>
);

export const BookOpenIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <Icon {...props}>
        <path d="M12 6.25a.75.75 0 01.75.75v10.5a.75.75 0 01-1.5 0V7a.75.75 0 01.75-.75z" />
        <path fillRule="evenodd" d="M3 6a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 6v12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 18V6zm2.25 1.5a.75.75 0 00-.75.75v10.5c0 .414.336.75.75.75h13.5a.75.75 0 00.75-.75V8.25a.75.75 0 00-.75-.75H5.25z" clipRule="evenodd" />
    </Icon>
);

export const QuestionMarkCircleIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <Icon {...props}>
        <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zm-1.75 5.5a1.75 1.75 0 113.5 0 1.75 1.75 0 01-3.5 0zM12 12.25a.75.75 0 00-.75.75v2.25a.75.75 0 001.5 0v-2.25a.75.75 0 00-.75-.75z" clipRule="evenodd" />
    </Icon>
);

export const UserShieldIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <Icon {...props}>
        <path fillRule="evenodd" d="M12 1.5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0V2.25A.75.75 0 0112 1.5z" />
        <path fillRule="evenodd" d="M5.414 7.5a1.5 1.5 0 011.06-1.06l3-3a1.5 1.5 0 012.122 0l3 3a1.5 1.5 0 011.06 1.06l1.522 4.567a1.5 1.5 0 01-.88 1.632l-4.5 2.25a1.5 1.5 0 01-1.326 0l-4.5-2.25a1.5 1.5 0 01-.88-1.632l1.522-4.567zM12 10.5a1.5 1.5 0 110 3 1.5 1.5 0 010-3z" clipRule="evenodd" />
    </Icon>
);

export const LinkIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <Icon {...props}>
        <path d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.359.828l-1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244" />
    </Icon>
);

export const XIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <Icon {...props} fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </Icon>
);

export const ChatBubbleLeftRightIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <Icon {...props}>
    <path fillRule="evenodd" d="M3 10.5a.75.75 0 01.75-.75h10.5a.75.75 0 010 1.5H3.75a.75.75 0 01-.75-.75zM3 6a.75.75 0 01.75-.75h10.5a.75.75 0 010 1.5H3.75A.75.75 0 013 6zm.75 9a.75.75 0 000 1.5h6a.75.75 0 000-1.5h-6z" clipRule="evenodd" />
    <path d="M19.5 6.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM15 6.75a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
  </Icon>
);

export const PlusCircleIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <Icon {...props}>
        <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zM12.75 9a.75.75 0 00-1.5 0v2.25H9a.75.75 0 000 1.5h2.25V15a.75.75 0 001.5 0v-2.25H15a.75.75 0 000-1.5h-2.25V9z" clipRule="evenodd" />
    </Icon>
);

export const TrashIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <Icon {...props}>
        <path fillRule="evenodd" d="M16.5 4.478v.227a48.816 48.816 0 01-3.878.512.75.75 0 11-.256-1.478A48.58 48.58 0 0016.5 4.478zM12 1.5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0112 1.5zm-5.023 2.28a.75.75 0 011.06 0l2.25 2.25a.75.75 0 11-1.06 1.06l-2.25-2.25a.75.75 0 010-1.06zM15.213 6.39a.75.75 0 011.06 0l2.25 2.25a.75.75 0 11-1.06 1.06l-2.25-2.25a.75.75 0 010-1.06z" clipRule="evenodd" />
        <path d="M4.5 9.75a.75.75 0 00-.75.75v8.25c0 .414.336.75.75.75h15a.75.75 0 00.75-.75V10.5a.75.75 0 00-.75-.75h-15z" />
    </Icon>
);

export const CheckCircleIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <Icon {...props}>
    <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clipRule="evenodd" />
  </Icon>
);

export const ExclamationTriangleIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <Icon {...props}>
    <path fillRule="evenodd" d="M9.401 3.003c1.155-2 4.043-2 5.197 0l7.557 13.134c1.155 2-.772 4.5-3.297 4.5H5.14c-2.525 0-4.452-2.5-3.297-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z" clipRule="evenodd" />
  </Icon>
);
