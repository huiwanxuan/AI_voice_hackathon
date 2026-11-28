import { describe, expect, it } from 'vitest';
import { journeyPages, scenes } from '@/lib/story';

describe('Nezha canonical journey', () => {
  it('preserves all 20 milestones in the requested sequence', () => {
    expect(scenes.map(s => s.sceneTitleZh)).toEqual(['灵珠转世','闹海抽鳞','射杀碧云','龙王问罪','断臂剖腹','逐父索命','托塔天王','莲花化身','再世为师','赐赠法宝','修炼神通','大战四海','降龙缚龙','劝父归心','重回陈塘关','城门立威','助周伐纣','战功赫赫','肉身成圣','守望人间']);
  });
  it('groups five scenes into each of four acts', () => {
    expect(scenes.map(s => s.actNumber)).toEqual([1,1,1,1,1,2,2,2,2,2,3,3,3,3,3,4,4,4,4,4]);
  });
  it('offers a sequential four-page highlight from all four acts', () => {
    expect(journeyPages(4).map(s => s.pageNumber)).toEqual([1,8,14,20]);
    expect(journeyPages(4).map(s => s.actNumber)).toEqual([1,2,3,4]);
  });
  it('provides all four requested languages on every scene', () => {
    for (const scene of scenes) expect(scene.storySegments.map(s => s.lang)).toEqual(['zh-CN','en-SG','yue-HK','ms-MY']);
  });
  it('frames the sacrifice gently without explicit injury', () => {
    const sacrifice = scenes.find(s => s.pageNumber === 5);
    expect(sacrifice?.storySegments[0]?.text).toContain('爱留在');
    expect(sacrifice?.storySegments.map(s => s.text).join(' ')).not.toMatch(/blood|disembowel|血|剖腹|断臂/i);
  });
});