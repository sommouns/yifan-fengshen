export interface OriginalDishMeta {
  url: string
  source: string
}

export interface OriginalChefMeta {
  url: string
  objectPosition: 'top' | 'center'
}

/**
 * 100% visually verified authentic broadcast frames from Tencent Video's 《一饭封神》 S1 & S2.
 * Every file exists in public/images/original/<dishId>.jpg.
 */
export const ORIGINAL_DISH_MEDIA: Record<string, OriginalDishMeta> = {
  // 第一季（17 道节目正片原图）
  's1-02': { url: '/images/original/s1-02.jpg', source: '腾讯视频《一饭封神》第一季正片实拍' },
  's1-03': { url: '/images/original/s1-03.jpg', source: '腾讯视频《一饭封神》第一季正片实拍' },
  's1-04': { url: '/images/original/s1-04.jpg', source: '腾讯视频《一饭封神》第一季正片实拍' },
  's1-06': { url: '/images/original/s1-06.jpg', source: '腾讯视频《一饭封神》第一季正片实拍' },
  's1-10': { url: '/images/original/s1-10.jpg', source: '腾讯视频《一饭封神》第一季 1v1 对决实拍' },
  's1-11': { url: '/images/original/s1-11.jpg', source: '腾讯视频《一饭封神》第一季 1v1 对决实拍' },
  's1-13': { url: '/images/original/s1-13.jpg', source: '腾讯视频《一饭封神》第一季经营战实拍' },
  's1-15': { url: '/images/original/s1-15.jpg', source: '腾讯视频《一饭封神》第一季正片实拍' },
  's1-16': { url: '/images/original/s1-16.jpg', source: '腾讯视频《一饭封神》第一季正片实拍' },
  's1-17': { url: '/images/original/s1-17.jpg', source: '腾讯视频《一饭封神》第一季总决赛夺冠实拍' },
  's1-21': { url: '/images/original/s1-21.jpg', source: '腾讯视频《一饭封神》第一季正片实拍' },
  's1-22': { url: '/images/original/s1-22.jpg', source: '腾讯视频《一饭封神》第一季正片实拍' },
  's1-25': { url: '/images/original/s1-25.jpg', source: '腾讯视频《一饭封神》第一季 1v1 对决实拍' },
  's1-26': { url: '/images/original/s1-26.jpg', source: '腾讯视频《一饭封神》第一季 1v1 对决实拍' },
  's1-28': { url: '/images/original/s1-28.jpg', source: '腾讯视频《一饭封神》第一季 1v1 对决实拍' },
  's1-38': { url: '/images/original/s1-38.jpg', source: '腾讯视频《一饭封神》第一季经营战实拍' },
  's1-39': { url: '/images/original/s1-39.jpg', source: '腾讯视频《一饭封神》第一季总决赛实拍' },

  // 第二季（7 道节目正片原图）
  's2-01': { url: '/images/original/s2-01.jpg', source: '腾讯视频《一饭封神2》正片实拍' },
  's2-02': { url: '/images/original/s2-02.jpg', source: '腾讯视频《一饭封神2》正片实拍' },
  's2-14': { url: '/images/original/s2-14.jpg', source: '腾讯视频《一饭封神2》正片实拍' },
  's2-18': { url: '/images/original/s2-18.jpg', source: '腾讯视频《一饭封神2》总决赛封神实拍' },
  's2-26': { url: '/images/original/s2-26.jpg', source: '腾讯视频《一饭封神2》正片实拍' },
  's2-36': { url: '/images/original/s2-36.jpg', source: '腾讯视频《一饭封神2》总决赛实拍' },
  's2-40': { url: '/images/original/s2-40.jpg', source: '腾讯视频《一饭封神2》正片实拍' },
}

/**
 * 39 verified official Tencent Video chef posters & broadcast portraits.
 * Every file exists in public/images/chefs/<chefId>.jpg.
 */
export const ORIGINAL_CHEF_PORTRAITS: Record<string, OriginalChefMeta> = {
  // 第一季厨师官方剧照 / 海报（23 位）
  'qu-yuyu': { url: '/images/chefs/qu-yuyu.jpg', objectPosition: 'top' },
  'yang-yanbin': { url: '/images/chefs/yang-yanbin.jpg', objectPosition: 'center' },
  'li-zian': { url: '/images/chefs/li-zian.jpg', objectPosition: 'center' },
  'shuai-xiaojian': { url: '/images/chefs/shuai-xiaojian.jpg', objectPosition: 'center' },
  'shao-delong': { url: '/images/chefs/shao-delong.jpg', objectPosition: 'center' },
  'ran-shao': { url: '/images/chefs/ran-shao.jpg', objectPosition: 'center' },
  'dong-jiaqi': { url: '/images/chefs/dong-jiaqi.jpg', objectPosition: 'center' },
  'zeng-huaijun': { url: '/images/chefs/zeng-huaijun.jpg', objectPosition: 'center' },
  'yang-kang': { url: '/images/chefs/yang-kang.jpg', objectPosition: 'center' },
  'gao-yonghao': { url: '/images/chefs/gao-yonghao.jpg', objectPosition: 'center' },
  'zaotai-laowantong': { url: '/images/chefs/zaotai-laowantong.jpg', objectPosition: 'center' },
  'huaxuexi-liangchu': { url: '/images/chefs/huaxuexi-liangchu.jpg', objectPosition: 'center' },
  'xunzhenwei-meishu': { url: '/images/chefs/xunzhenwei-meishu.jpg', objectPosition: 'center' },
  'zhou-huan': { url: '/images/chefs/zhou-huan.jpg', objectPosition: 'center' },
  'ye-jiankai': { url: '/images/chefs/ye-jiankai.jpg', objectPosition: 'center' },
  'yu-tao': { url: '/images/chefs/yu-tao.jpg', objectPosition: 'top' },
  'modeng-jiachangcai': { url: '/images/chefs/modeng-jiachangcai.jpg', objectPosition: 'center' },
  'wo-bushi-nvwang': { url: '/images/chefs/wo-bushi-nvwang.jpg', objectPosition: 'center' },
  'long-ning': { url: '/images/chefs/long-ning.jpg', objectPosition: 'center' },
  'youmu-xiaochu': { url: '/images/chefs/youmu-xiaochu.jpg', objectPosition: 'top' },
  'lucas-chef': { url: '/images/chefs/lucas-chef.jpg', objectPosition: 'top' },
  'shanye-hengheng': { url: '/images/chefs/shanye-hengheng.jpg', objectPosition: 'center' },
  'chen-xiaodong': { url: '/images/chefs/chen-xiaodong.jpg', objectPosition: 'center' },

  // 第二季厨师官方定妆海报 / 剧照（16 位）
  'deng-huadong': { url: '/images/chefs/deng-huadong.jpg', objectPosition: 'top' },
  'zhang-wenwen': { url: '/images/chefs/zhang-wenwen.jpg', objectPosition: 'top' },
  'cao-siquan': { url: '/images/chefs/cao-siquan.jpg', objectPosition: 'top' },
  'liu-yongkang': { url: '/images/chefs/liu-yongkang.jpg', objectPosition: 'top' },
  'eric-raty': { url: '/images/chefs/eric-raty.jpg', objectPosition: 'top' },
  'zhang-jiayu': { url: '/images/chefs/zhang-jiayu.jpg', objectPosition: 'top' },
  'chen-mingmei': { url: '/images/chefs/chen-mingmei.jpg', objectPosition: 'top' },
  'du-guojin': { url: '/images/chefs/du-guojin.jpg', objectPosition: 'top' },
  'su-hua': { url: '/images/chefs/su-hua.jpg', objectPosition: 'top' },
  'zhao-yong': { url: '/images/chefs/zhao-yong.jpg', objectPosition: 'top' },
  'shanye-xiaobeilou': { url: '/images/chefs/shanye-xiaobeilou.jpg', objectPosition: 'center' },
  'zhang-long': { url: '/images/chefs/zhang-long.jpg', objectPosition: 'top' },
  'yu-mingye': { url: '/images/chefs/yu-mingye.jpg', objectPosition: 'top' },
  'wen-youcheng': { url: '/images/chefs/wen-youcheng.jpg', objectPosition: 'top' },
  'cai-shiwei': { url: '/images/chefs/cai-shiwei.jpg', objectPosition: 'top' },
  'wang-gang-chef': { url: '/images/chefs/wang-gang-chef.jpg', objectPosition: 'top' },
}

export const ORIGINAL_DISH_COUNT = Object.keys(ORIGINAL_DISH_MEDIA).length
export const ORIGINAL_CHEF_COUNT = Object.keys(ORIGINAL_CHEF_PORTRAITS).length
