import React from 'react';
import {
  BGM_TRACK_LABELS,
  playCartoonImpact,
  playAdditionSfx,
} from '../utils/audio';
import { getBgmTrackForSeries } from '../constants/seriesCatalog';
import { useJollamanStageEngine } from '../hooks/useJollamanStageEngine';
import { JollamanStageShell } from './JollamanStageShell';
import { tRevealSubtitle, tWordMeaning } from '../utils/i18nSlot';
import { romanizeKorean } from '../utils/koreanRomanizer';
import { getSeriesCornerIcon } from './JollamanFlashcardIcons';
import { useI18n } from '../context/I18nContext';
import { UnifiedStageTipBox } from './UnifiedStageTipBox';
import { getAdditionTip } from '../utils/seriesGrammarTips';

const SERIES11_MEANINGS: Record<AdditionKey, string> = {
  콧물: 'Runny nose',
  촛불: 'Candlelight',
  깻잎: 'Perilla leaf',
  한여름: 'Midsummer',
  색연필: 'Colored pencil',
  서울역: 'Seoul Station',
};
import { JollamanCharacterSvg, JollamanFaceMode, SparkleBurstSvg } from './JollamanSprites';
import { GiantHangulSvg, ElectricZapSvg } from './JollamanSprites8';
import {
  AdditionKey,
  AdditionBackdrop,
  TissueBoxSvg,
  DoubleCandleSvg,
  SesameLeafSvg,
  BlazingSunSvg,
  ColoredPencilSvg,
  TrainStationSignSvg,
} from './JollamanSprites11';

export interface AdditionItem {
  key: AdditionKey;
  skyLabel: string;
  ruleBadge: string;
  resultDisplay: string;
  pronunciation: string;
  ttsReveal: string;
  color: string;
  skyX: number;
  skyY: number;
}

export const ADDITION_ITEMS: AdditionItem[] = [
  {
    key: '콧물',
    skyLabel: '콧물',
    ruleBadge: '사잇소리 비음화',
    resultDisplay: '콧물 → [콘물]',
    pronunciation: '콘물',
    ttsReveal: '콧|물||콘물!',
    color: '#E11D48',
    skyX: 110,
    skyY: 60,
  },
  {
    key: '촛불',
    skyLabel: '촛불',
    ruleBadge: '사잇소리 된소리',
    resultDisplay: '촛불 → [초뿔]',
    pronunciation: '초뿔',
    ttsReveal: '촛|불||초뿔!',
    color: '#EA580C',
    skyX: 266,
    skyY: 84,
  },
  {
    key: '깻잎',
    skyLabel: '깻잎',
    ruleBadge: '사잇소리+ㄴ첨가',
    resultDisplay: '깻잎 → [깬닙]',
    pronunciation: '깬닙',
    ttsReveal: '깻|잎||깬닙!',
    color: '#16A34A',
    skyX: 422,
    skyY: 60,
  },
  {
    key: '한여름',
    skyLabel: '한여름',
    ruleBadge: 'ㄴ첨가',
    resultDisplay: '한여름 → [한녀름]',
    pronunciation: '한녀름',
    ttsReveal: '한|여|름||한녀름!',
    color: '#D97706',
    skyX: 578,
    skyY: 84,
  },
  {
    key: '색연필',
    skyLabel: '색연필',
    ruleBadge: 'ㄴ첨가+비음화',
    resultDisplay: '색연필 → [생년필]',
    pronunciation: '생년필',
    ttsReveal: '색|연|필||생년필!',
    color: '#7C3AED',
    skyX: 734,
    skyY: 60,
  },
  {
    key: '서울역',
    skyLabel: '서울역',
    ruleBadge: 'ㄴ첨가+유음화',
    resultDisplay: '서울역 → [서울력]',
    pronunciation: '서울력',
    ttsReveal: '서|울|역||서울력!',
    color: '#0284C7',
    skyX: 890,
    skyY: 84,
  },
];

interface JollamanAdditionSimulationProps {
  audioEnabled?: boolean;
}

const LEFT_EDGE_X = 95;
const RIGHT_EDGE_X = 875;
const ACTION_SPOT_X = 320;
const GROUND_Y = 368;

const getActionDuration = (key: AdditionKey): number => {
  if (key === '한여름' || key === '색연필' || key === '서울역') return 3.65;
  return 3.55;
};

export const JollamanAdditionSimulation: React.FC<JollamanAdditionSimulationProps> = ({
  audioEnabled = true,
}) => {
  const { lang } = useI18n();
  const {
    phase,
    selectedItem,
    learnedKeys,
    bgmEnabled,
    setBgmEnabled,
    anim,
    walkCycle,
    shorts,
    toggleJollaPause,
    resetToWalking,
    handleItemClick,
  } = useJollamanStageEngine<AdditionItem, AdditionKey>({
    seriesNum: 11,
    seriesTitle: '10. J-발음맨 (사잇소리·ㄴ첨가)',
    items: ADDITION_ITEMS,
    audioEnabled,
    bgmTrack: getBgmTrackForSeries('addition'),
    initialWalkX: 180,
    leftEdgeX: LEFT_EDGE_X,
    rightEdgeX: RIGHT_EDGE_X,
    actionSpotX: ACTION_SPOT_X,
    approachDuration: 1.05,
    scrollSpeedOnApproach: 320,
    aftermathAnimMaxDur: 1.45,
    alwaysResetWalkX: true,
    playPopOnSelect: true,
    getKey: (item) => item.key,
    getLabel: (item) => item.resultDisplay,
    getBadge: (item) => item.ruleBadge,
    getAccentColor: (item) => item.color,
    getCaption: (item) => `${item.ruleBadge} · ${item.resultDisplay}`,
    getSpeakText: (item) => item.ttsReveal,
    getActionDuration: (item) => getActionDuration(item.key),
    getTargetStartX: (item) =>
      item.key === '한여름' || item.key === '색연필' || item.key === '서울역' ? 730 : 700,
    onActionProgress: (item, t, { audioEnabled: audioOn, impactTriggered, secondaryTriggered, markImpact, markSecondary }) => {
      if (t >= 0.34 && !impactTriggered) {
        markImpact();
        if (audioOn) {
          const sfxMap: Record<
            AdditionKey,
            'noseSait' | 'candleSait' | 'leafAdd' | 'summerAdd'
          > = {
            콧물: 'noseSait',
            촛불: 'candleSait',
            깻잎: 'leafAdd',
            한여름: 'summerAdd',
            색연필: 'summerAdd',
            서울역: 'leafAdd',
          };
          playAdditionSfx(sfxMap[item.key]);
        }
      }
      if (t >= 0.66 && !secondaryTriggered) {
        markSecondary();
        if (audioOn) {
          if (item.key === '색연필' || item.key === '서울역') {
            playCartoonImpact();
          } else if (item.key === '한여름' || item.key === '촛불') {
            playCartoonImpact();
          }
        }
      }
    },
  });

  const activeKey = selectedItem.key;

  const isWalkingMotion = phase === 'walking' || phase === 'approaching';
  const legSwing = isWalkingMotion ? Math.sin(walkCycle) * 18 : 0;
  const armSwing = isWalkingMotion ? Math.sin(walkCycle + Math.PI) * 16 : 0;
  const bounceY = isWalkingMotion ? Math.abs(Math.sin(walkCycle)) * 4 : 0;

  let jollaX = anim.walkX;
  let jollaY = GROUND_Y - 52 - bounceY;
  let jollaRot = 0;
  const jollaFacing = phase === 'walking' ? anim.walkDir : 1;
  let jollaFaceMode: JollamanFaceMode = 'happy';

  if (phase === 'action') {
    const t = anim.actionT;
    switch (activeKey) {
      case '콧물': {
        jollaX = 700;
        if (t < 0.36) {
          jollaY = GROUND_Y - 52;
          jollaFaceMode = 'happy';
        } else {
          const hop = Math.sin(Math.min((t - 0.36) / 0.4, 1) * Math.PI) * 32;
          jollaX = 700 + Math.min((t - 0.36) / 0.4, 1) * 30;
          jollaY = GROUND_Y - 52 - hop;
          jollaFaceMode = 'panic';
        }
        break;
      }
      case '촛불': {
        jollaX = 700;
        if (t < 0.38) {
          jollaY = GROUND_Y - 52;
          jollaFaceMode = 'happy';
        } else {
          const hop = Math.sin(Math.min((t - 0.38) / 0.42, 1) * Math.PI) * 42;
          jollaX = 700 + Math.min((t - 0.38) / 0.42, 1) * 60;
          jollaY = GROUND_Y - 52 - hop;
          jollaFaceMode = 'panic';
        }
        break;
      }
      case '깻잎': {
        jollaX = 700;
        if (t < 0.42) {
          jollaY = GROUND_Y - 52;
          jollaFaceMode = 'happy';
        } else {
          const hop = Math.abs(Math.sin(Math.min((t - 0.42) / 0.45, 1) * Math.PI * 2)) * 22;
          jollaY = GROUND_Y - 52 - hop;
          jollaFaceMode = 'happy';
        }
        break;
      }
      case '한여름': {
        jollaX = 730;
        if (t < 0.44) {
          jollaY = GROUND_Y - 52;
          jollaFaceMode = 'panic';
        } else {
          const knock = Math.min((t - 0.44) / 0.34, 1);
          jollaX = 730 + knock * 75;
          jollaY = GROUND_Y - 52 - Math.sin(knock * Math.PI) * 48 + knock * 14;
          jollaRot = knock * 72;
          jollaFaceMode = 'dizzy';
        }
        break;
      }
      case '색연필': {
        jollaX = 730;
        if (t < 0.42) {
          jollaY = GROUND_Y - 52;
          jollaFaceMode = 'happy';
        } else {
          const hop = Math.sin(Math.min((t - 0.42) / 0.45, 1) * Math.PI) * 44;
          jollaY = GROUND_Y - 52 - hop;
          jollaFaceMode = 'panic';
        }
        break;
      }
      case '서울역': {
        jollaX = 730;
        if (t < 0.42) {
          jollaY = GROUND_Y - 52;
          jollaFaceMode = 'happy';
        } else {
          const jump = Math.sin(Math.min((t - 0.42) / 0.44, 1) * Math.PI);
          jollaY = GROUND_Y - 52 - jump * 52;
          jollaFaceMode = 'happy';
        }
        break;
      }
    }
  } else if (phase === 'aftermath' || phase === 'reveal') {
    switch (activeKey) {
      case '콧물':
        jollaX = 730;
        jollaY = GROUND_Y - 52;
        jollaFaceMode = 'dizzy';
        break;
      case '촛불':
        jollaX = 760;
        jollaY = GROUND_Y - 52;
        jollaFaceMode = 'panic';
        break;
      case '깻잎':
        jollaX = 700;
        jollaY = GROUND_Y - 52;
        jollaFaceMode = 'happy';
        break;
      case '한여름':
        jollaX = 805;
        jollaY = GROUND_Y - 38;
        jollaRot = 72;
        jollaFaceMode = 'dizzy';
        break;
      case '색연필':
        jollaX = 730;
        jollaY = GROUND_Y - 52;
        jollaFaceMode = 'happy';
        break;
      case '서울역':
        jollaX = 730;
        jollaY = GROUND_Y - 52;
        jollaFaceMode = 'happy';
        break;
    }
  }

  const revealSubtitle = tRevealSubtitle(
    11,
    selectedItem.key,
    `${selectedItem.ruleBadge} · ${selectedItem.resultDisplay}`
  );
  const cameraViewBox = shorts.computeViewBox(jollaX, jollaY);

  return (
    <JollamanStageShell
      icon="🧲"
      title="10. J-발음맨 (사잇소리·ㄴ첨가)"
      accentButtonClass="bg-rose-600 hover:bg-rose-700"
      stageBgClass="bg-rose-50"
      ariaLabel="J-man 10 사잇소리·ㄴ첨가 2D 시뮬레이션 무대"
      cameraViewBox={cameraViewBox}
      phase={phase}
      walkTime={anim.walkTime}
      shorts={shorts}
      bgmConfig={{
        track: getBgmTrackForSeries('addition'),
        enabled: bgmEnabled,
        audioEnabled,
        onToggle: () => setBgmEnabled((v) => !v),
        activeClass: 'bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100',
        activeLabel: BGM_TRACK_LABELS[getBgmTrackForSeries('addition')].badge,
        title: BGM_TRACK_LABELS[getBgmTrackForSeries('addition')].title,
      }}
      items={ADDITION_ITEMS}
      selectedItem={selectedItem}
      learnedKeys={learnedKeys}
      getKey={(item) => item.key}
      getSkyX={(item) => item.skyX}
      getSkyY={(item) => item.skyY}
      getColor={(item) => item.color}
      skyTokenStyle="pill"
      pillWidth={102}
      pillHeight={48}
      getTokenText={(item) => item.skyLabel}
      onSelectItem={handleItemClick}
      onResetToWalking={resetToWalking}
      hideComicBubble={true}
      captionBarWidth={600}
      walkingHint="하늘의 사잇소리·ㄴ첨가 (콧물 ~ 서울역)을 눌러보세요!"
      activeCaption={`${selectedItem.resultDisplay} · [${selectedItem.pronunciation}] (${selectedItem.ruleBadge})`}
      revealAriaLabel={`${selectedItem.resultDisplay} 학습 화면`}
      revealGlyph={
        selectedItem.resultDisplay.includes('[')
          ? `[${selectedItem.pronunciation}]`
          : selectedItem.pronunciation
      }
      revealGlyphSize="medium"
      revealHeadline={<span>{selectedItem.resultDisplay}</span>}
      revealSubtitle={revealSubtitle}
      unifiedExternalCaptionBar={true}
      externalTipNode={
        <UnifiedStageTipBox
          {...getAdditionTip(
            lang,
            phase === 'walking',
            activeKey,
            selectedItem.resultDisplay
          )}
        />
      }
      flashcard={(() => {
        const [leftPart, rightPart] = selectedItem.resultDisplay.split('→').map((s) => s.trim());
        const isPhoneticBracket = selectedItem.resultDisplay.includes('[');
        return {
          glyph: isPhoneticBracket ? `[${selectedItem.pronunciation}]` : selectedItem.pronunciation,
          subLabel: selectedItem.ruleBadge,
          accentColor: selectedItem.color,
          headlineNode: rightPart ? (
            <>
              <span>{leftPart}</span>
              <span className="mx-1.5 text-slate-400">→</span>
              <span style={{ color: selectedItem.color }}>{rightPart}</span>
            </>
          ) : (
            <span style={{ color: selectedItem.color }}>{selectedItem.resultDisplay}</span>
          ),
          headlineCharLen: selectedItem.resultDisplay.length,
          meaning: tWordMeaning(11, selectedItem.key, SERIES11_MEANINGS[selectedItem.key]),
          romanization: romanizeKorean(selectedItem.pronunciation),
          cornerIcon: getSeriesCornerIcon(11, selectedItem.key, anim.walkTime),
        };
      })()}
      backdropSlot={
        <AdditionBackdrop
          activeKey={phase === 'walking' ? ADDITION_ITEMS[0].key : activeKey}
          isWalkingMode={false}
          walkTime={anim.walkTime}
          scrollOffset={anim.worldScrollX}
        />
      }
    >

          {/* 3. GIANT INTERACTIVE MECHANICS */}
          {phase !== 'walking' && (
            <g opacity={phase === 'approaching' ? Math.min(1, anim.objectAppear * 1.25) : 1}>
              {/* 1. 콧물 -> [콘물] (ㅅ sneezes in and morphs into ㄴ before ㅁ!) */}
              {activeKey === '콧물' && (() => {
                const t = phase === 'action' ? anim.actionT : phase === 'approaching' ? 0 : 1;
                const sneezed = t >= 0.34;
                const merged = t >= 0.7;
                const dropP = sneezed ? Math.min((t - 0.34) / 0.28, 1) : 0;

                return (
                  <g>
                    <g transform="translate(155, 344)">
                      <TissueBoxSvg pop={sneezed ? 1 : 0.2} />
                    </g>

                    {!merged ? (
                      <g>
                        <g transform="translate(305, 224)">
                          <GiantHangulSvg text="코" size={172} fill="#1E293B" />
                        </g>
                        {sneezed && (
                          <g transform={`translate(${305}, ${125 + dropP * 195})`}>
                            <GiantHangulSvg
                              text={t >= 0.56 ? 'ㄴ' : 'ㅅ'}
                              size={116}
                              fill={t >= 0.56 ? '#E11D48' : '#38BDF8'}
                            />
                          </g>
                        )}
                        <g transform="translate(505, 236)">
                          <GiantHangulSvg text="물" size={172} fill="#0284C7" />
                        </g>
                      </g>
                    ) : (
                      <g>
                        <g transform="translate(305, 240)">
                          <GiantHangulSvg text="콘" size={174} fill="#E11D48" />
                        </g>
                        <g transform="translate(515, 240)">
                          <GiantHangulSvg text="물" size={170} fill="#0284C7" />
                        </g>
                      </g>
                    )}

                    {merged && (
                      <g transform="translate(410, 240)">
                        <SparkleBurstSvg color="#38BDF8" progress={anim.aftermathT} />
                      </g>
                    )}
                  </g>
                );
              })()}

              {/* 2. 촛불 -> [초뿔] (ㅅ jumps in and blasts candle flame twice as big -> ㅃ!) */}
              {activeKey === '촛불' && (() => {
                const t = phase === 'action' ? anim.actionT : phase === 'approaching' ? 0 : 1;
                const flared = t >= 0.36;
                const merged = t >= 0.7;

                return (
                  <g>
                    <g transform="translate(595, 332)">
                      <DoubleCandleSvg
                        flared={flared}
                        flicker={0.94 + Math.sin(anim.walkTime * 16) * 0.08}
                      />
                    </g>

                    {!merged ? (
                      <g>
                        <g transform="translate(295, 226)">
                          <GiantHangulSvg text="초" size={170} fill="#1E293B" />
                        </g>
                        {flared && (
                          <g transform="translate(295, 322)">
                            <GiantHangulSvg text="ㅅ" size={112} fill="#EA580C" />
                          </g>
                        )}
                        <g transform="translate(485, 238)">
                          <GiantHangulSvg text="불" size={172} fill="#EA580C" />
                        </g>
                      </g>
                    ) : (
                      <g>
                        <g transform="translate(295, 240)">
                          <GiantHangulSvg text="초" size={170} fill="#1E293B" />
                        </g>
                        <g transform="translate(505, 240)">
                          <GiantHangulSvg text="뿔" size={176} fill="#EA580C" />
                        </g>
                      </g>
                    )}

                    {flared && !merged && phase === 'action' && (
                      <g transform={`translate(390, 235) scale(${1 + Math.sin(t * 44) * 0.16})`}>
                        <ElectricZapSvg color="#FACC15" />
                      </g>
                    )}
                    {merged && (
                      <g transform="translate(405, 240)">
                        <SparkleBurstSvg color="#FACC15" progress={anim.aftermathT} />
                      </g>
                    )}
                  </g>
                );
              })()}

              {/* 3. 깻잎 -> [깬닙] (ㅅ and ㄴ pop out together into twin ㄴ + ㄴ!) */}
              {activeKey === '깻잎' && (() => {
                const t = phase === 'action' ? anim.actionT : phase === 'approaching' ? 0 : 1;
                const popped = t >= 0.34;
                const merged = t >= 0.7;

                return (
                  <g>
                    <g transform="translate(160, 318)">
                      <SesameLeafSvg scale={popped ? 1.15 : 1} />
                    </g>

                    {!merged ? (
                      <g>
                        <g transform="translate(295, 224)">
                          <GiantHangulSvg text="깨" size={158} fill="#1E293B" />
                        </g>
                        {popped && (
                          <g>
                            <g transform="translate(295, 322)">
                              <GiantHangulSvg text="ㄴ" size={108} fill="#16A34A" />
                            </g>
                            <g transform="translate(425, 228)">
                              <GiantHangulSvg text="ㄴ" size={102} fill="#16A34A" />
                            </g>
                          </g>
                        )}
                        <g transform="translate(545, 238)">
                          <GiantHangulSvg text="잎" size={158} fill="#15803D" />
                        </g>
                      </g>
                    ) : (
                      <g>
                        <g transform="translate(320, 240)">
                          <GiantHangulSvg text="깬" size={172} fill="#16A34A" />
                        </g>
                        <g transform="translate(530, 240)">
                          <GiantHangulSvg text="닙" size={172} fill="#15803D" />
                        </g>
                      </g>
                    )}

                    {merged && (
                      <g transform="translate(425, 240)">
                        <SparkleBurstSvg color="#22C55E" progress={anim.aftermathT} />
                      </g>
                    )}
                  </g>
                );
              })()}

              {/* 4. 한여름 -> [한녀름] (Surprise ㄴ drops from sky into 여!) */}
              {activeKey === '한여름' && (() => {
                const t = phase === 'action' ? anim.actionT : phase === 'approaching' ? 0 : 1;
                const dropped = t >= 0.34;
                const merged = t >= 0.72;
                const fallP = dropped ? Math.min((t - 0.34) / 0.32, 1) : 0;

                return (
                  <g>
                    <g transform="translate(150, 160)">
                      <BlazingSunSvg pulse={1 + Math.sin(anim.walkTime * 6) * 0.06} />
                    </g>

                    <g transform="translate(255, 242)">
                      <GiantHangulSvg text="한" size={152} fill="#1E293B" />
                    </g>

                    {!merged ? (
                      <g>
                        {dropped && (
                          <g transform={`translate(430, ${92 + fallP * 136})`}>
                            <GiantHangulSvg text="ㄴ" size={110} fill="#D97706" />
                          </g>
                        )}
                        <g transform="translate(430, 242)">
                          <GiantHangulSvg text="여" size={152} fill="#EA580C" />
                        </g>
                      </g>
                    ) : (
                      <g transform="translate(430, 242)">
                        <GiantHangulSvg text="녀" size={158} fill="#D97706" />
                      </g>
                    )}

                    <g transform="translate(605, 242)">
                      <GiantHangulSvg text="름" size={152} fill="#1E293B" />
                    </g>

                    {merged && (
                      <g transform="translate(430, 242)">
                        <SparkleBurstSvg color="#F59E0B" progress={anim.aftermathT} />
                      </g>
                    )}
                  </g>
                );
              })()}

              {/* 5. 색연필 -> [생년필] (ㄴ첨가 + 비음화: 여→녀 & ㄱ→ㅇ!) */}
              {activeKey === '색연필' && (() => {
                const t = phase === 'action' ? anim.actionT : phase === 'approaching' ? 0 : 1;
                const dropped = t >= 0.34;
                const nasalized = t >= 0.56;
                const merged = t >= 0.72;
                const fallP = dropped ? Math.min((t - 0.34) / 0.3, 1) : 0;

                return (
                  <g>
                    <g transform="translate(155, 336)">
                      <ColoredPencilSvg bounce={dropped && !merged ? Math.abs(Math.sin(t * 22)) : 0} />
                    </g>

                    {!merged ? (
                      <g>
                        <g transform="translate(255, 242)">
                          <GiantHangulSvg
                            text={nasalized ? '생' : '색'}
                            size={152}
                            fill={nasalized ? '#7C3AED' : '#1E293B'}
                          />
                        </g>
                        {dropped && (
                          <g transform={`translate(430, ${92 + fallP * 136})`}>
                            <GiantHangulSvg text="ㄴ" size={110} fill="#D97706" />
                          </g>
                        )}
                        <g transform="translate(430, 242)">
                          <GiantHangulSvg
                            text={nasalized ? '년' : '연'}
                            size={152}
                            fill={nasalized ? '#D97706' : '#64748B'}
                          />
                        </g>
                        <g transform="translate(605, 242)">
                          <GiantHangulSvg text="필" size={152} fill="#1E293B" />
                        </g>
                      </g>
                    ) : (
                      <g>
                        <g transform="translate(255, 242)">
                          <GiantHangulSvg text="생" size={156} fill="#7C3AED" />
                        </g>
                        <g transform="translate(430, 242)">
                          <GiantHangulSvg text="년" size={156} fill="#D97706" />
                        </g>
                        <g transform="translate(605, 242)">
                          <GiantHangulSvg text="필" size={152} fill="#1E293B" />
                        </g>
                      </g>
                    )}

                    {merged && (
                      <g transform="translate(360, 242)">
                        <SparkleBurstSvg color="#A855F7" progress={anim.aftermathT} />
                      </g>
                    )}
                  </g>
                );
              })()}

              {/* 6. 서울역 -> [서울력] (ㄴ첨가 + 유음화: 역→녁→력!) */}
              {activeKey === '서울역' && (() => {
                const t = phase === 'action' ? anim.actionT : phase === 'approaching' ? 0 : 1;
                const dropped = t >= 0.34;
                const liquidized = t >= 0.56;
                const merged = t >= 0.72;
                const fallP = dropped ? Math.min((t - 0.34) / 0.28, 1) : 0;

                return (
                  <g>
                    <g transform="translate(155, 338)">
                      <TrainStationSignSvg pulse={dropped ? 1 + Math.sin(t * 20) * 0.05 : 1} />
                    </g>

                    {!merged ? (
                      <g>
                        <g transform="translate(255, 242)">
                          <GiantHangulSvg text="서" size={152} fill="#1E293B" />
                        </g>
                        <g transform="translate(430, 242)">
                          <GiantHangulSvg text="울" size={152} fill="#0284C7" />
                        </g>
                        {dropped && !liquidized && (
                          <g transform={`translate(605, ${92 + fallP * 136})`}>
                            <GiantHangulSvg text="ㄴ" size={110} fill="#D97706" />
                          </g>
                        )}
                        <g transform="translate(605, 242)">
                          <GiantHangulSvg
                            text={liquidized ? '력' : dropped ? '녁' : '역'}
                            size={152}
                            fill={liquidized ? '#0284C7' : dropped ? '#D97706' : '#64748B'}
                          />
                        </g>
                      </g>
                    ) : (
                      <g>
                        <g transform="translate(255, 242)">
                          <GiantHangulSvg text="서" size={152} fill="#1E293B" />
                        </g>
                        <g transform="translate(430, 242)">
                          <GiantHangulSvg text="울" size={156} fill="#0284C7" />
                        </g>
                        <g transform="translate(605, 242)">
                          <GiantHangulSvg text="력" size={158} fill="#0284C7" />
                        </g>
                      </g>
                    )}

                    {merged && (
                      <g transform="translate(510, 242)">
                        <SparkleBurstSvg color="#38BDF8" progress={anim.aftermathT} />
                      </g>
                    )}
                  </g>
                );
              })()}
            </g>
          )}

          {/* 4. MAIN JOLLAMAN STICK FIGURE */}
          <g
            transform={`translate(${jollaX}, ${jollaY}) rotate(${jollaRot}, 0, 0) scale(${jollaFacing}, 1)`}
            onClick={toggleJollaPause}
            className="cursor-pointer"
          >
            <rect x="-48" y="-76" width="96" height="132" fill="transparent" />
            {jollaRot === 0 && jollaY < GROUND_Y && (
              <ellipse cx="0" cy={52 + bounceY} rx="18" ry="5" fill="#1E293B" opacity="0.22" />
            )}
            <JollamanCharacterSvg
              faceMode={jollaFaceMode}
              isWalking={isWalkingMotion}
              legSwing={legSwing}
              armSwing={armSwing}
              walkTime={anim.walkTime}
              activeChar={activeKey}
            />
            {(phase === 'aftermath' || phase === 'reveal') &&
              (activeKey === '콧물' || activeKey === '한여름') && (
                <text
                  x={Math.cos(anim.walkTime * 6) * 16}
                  y={-66 + Math.sin(anim.walkTime * 6) * 4}
                  fontSize="16"
                  textAnchor="middle"
                >
                  ⭐
                </text>
              )}
          </g>

    </JollamanStageShell>
  );
};
