'use client';

import React from 'react';
import { useApp } from '@/context/CircleUpContext';
import { Toast } from '@/components/Toast';
import { TopBar } from '@/components/layout/TopBar';
import { Drawer } from '@/components/layout/Drawer';
import { CommunitySpace } from '@/components/views/CommunitySpace';
import { DashboardPage } from '@/components/pages/DashboardPage';
import { DiscoverPage } from '@/components/pages/DiscoverPage';
import { MyCommunitiesPage } from '@/components/pages/MyCommunitiesPage';
import { MatchQuizPage } from '@/components/pages/MatchQuizPage';
import { EventsPage } from '@/components/pages/EventsPage';
import { ProjectsPage } from '@/components/pages/ProjectsPage';
import { WhiteboardPage } from '@/components/pages/WhiteboardPage';
import { ProfilePage } from '@/components/pages/ProfilePage';
import { MobileBar } from '@/components/layout/MobileBar';
import { WorkspaceModals } from '@/components/modals/WorkspaceModals';

export function Workspace() {
  const {
    isSpaceView,
  } = useApp();
  return (
    <div className="min-h-screen cu-canvas overflow-x-hidden">
      <TopBar />
      <Drawer />
      {isSpaceView ? (
        <CommunitySpace />
      ) : (
        <main className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-8 sm:py-12 pb-28 md:pb-14 flex flex-col gap-8 animate-fade-up">
          <DashboardPage />
          <DiscoverPage />
          <MyCommunitiesPage />
          <MatchQuizPage />
          <EventsPage />
          <ProjectsPage />
          <WhiteboardPage />
          <ProfilePage />
        </main>
      )}
      <MobileBar />
      <WorkspaceModals />
      <Toast />
    </div>
  );
}
