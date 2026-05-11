import sqlite3 from 'sqlite3';
import { join } from 'path';

const dbPath = join(__dirname, '../../db/database.sqlite');
const db = new sqlite3.Database(dbPath);

const seedData = () => {
  db.serialize(() => {
    db.run(`INSERT OR IGNORE INTO magazines (title, issue_date, cover_image, category, description, price) VALUES
      ('财经周刊 - 2024年第1期', '2024-01-07', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=finance%20magazine%20cover%20with%20business%20graphs%20and%20charts&image_size=landscape_16_9', '周刊', '聚焦2024年经济展望与投资策略', 15.00),
      ('财经周刊 - 2024年第2期', '2024-01-14', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=finance%20magazine%20cover%20stock%20market%20analysis&image_size=landscape_16_9', '周刊', '股市动态与行业分析', 15.00),
      ('财经月刊 - 2024年1月', '2024-01-01', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=finance%20monthly%20magazine%20cover%20business%20leaders&image_size=landscape_16_9', '月刊', '深度报道与专题分析', 35.00),
      ('财经周刊 - 2024年第3期', '2024-01-21', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=finance%20magazine%20cover%20global%20economy&image_size=landscape_16_9', '周刊', '全球财经头条与政策解读', 15.00)
    `);

    db.run(`INSERT OR IGNORE INTO magazine_articles (magazine_id, title, author, content, column, page_number) VALUES
      (1, '2024年中国经济展望', '张明', '2024年中国经济将在复杂多变的国际环境中稳步前行...', '封面专题', 1),
      (1, 'A股市场投资策略分析', '李军', '随着政策面持续向好，A股市场有望迎来新的发展机遇...', '专栏评论', 15),
      (1, '数字经济发展新趋势', '王芳', '数字经济正在成为推动经济增长的新引擎...', '产业观察', 25),
      (2, '美联储货币政策转向', '陈刚', '美联储近期宣布降息，全球资本市场反应积极...', '国际财经', 1),
      (2, '新能源行业投资机会', '刘洋', '新能源产业迎来黄金发展期，投资机会凸显...', '行业分析', 20),
      (3, '2023年财报深度解读', '赵雪', '上市公司年报披露完毕，整体业绩呈现稳中有升态势...', '财报解读', 1),
      (3, '消费市场复苏路径', '孙伟', '消费市场逐步回暖，新兴消费热点不断涌现...', '消费洞察', 30),
      (4, '全球产业链重构', '周涛', '地缘政治变化推动全球产业链加速重构...', '深度报道', 1),
      (4, '科技股投资逻辑', '吴静', '科技股估值回归理性，长期投资价值显现...', '投资专栏', 18)
    `);

    db.run(`INSERT OR IGNORE INTO news (title, content, author, category, hot, read_count) VALUES
      ('央行宣布下调存款准备金率0.5个百分点', '中国人民银行宣布，为支持实体经济发展，决定下调金融机构存款准备金率0.5个百分点...', '财经记者', '金融', 100, 5230),
      ('A股三大指数集体高开，科技板块领涨', '今日A股三大指数集体高开，半导体、人工智能等科技板块表现活跃...', '股市记者', '股市', 85, 4120),
      ('新能源汽车销量创新高，市场渗透率突破30%', '据最新数据显示，我国新能源汽车销量再创新高...', '产业记者', '产业', 78, 3560),
      ('房地产政策持续优化，市场信心逐步恢复', '多地出台房地产支持政策，市场预期逐步改善...', '地产记者', '政经', 72, 2890),
      ('消费复苏态势明显，零售数据超预期', '最新公布的零售数据显示，消费市场复苏态势良好...', '消费记者', '消费', 65, 2450),
      ('5G商用加速推进，数字经济再添动力', '5G商用进程持续加快，为数字经济发展注入新动能...', '科技记者', '科技', 60, 2100),
      ('美联储议息会议来袭，全球市场静待决策', '美联储即将召开议息会议，市场普遍预期将维持利率不变...', '国际记者', '国际', 55, 1890),
      ('国企改革深化，混改试点扩围', '国企改革三年行动收官，混改试点范围进一步扩大...', '政策记者', '政经', 50, 1650)
    `);

    db.run(`INSERT OR IGNORE INTO topics (title, description, cover_image, is_hot) VALUES
      ('2024年经济展望专题', '深入分析2024年宏观经济形势、政策走向与投资机会', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=economic%20outlook%202024%20business%20theme&image_size=landscape_16_9', 1),
      ('上市公司财报解读', '全面解读A股上市公司2023年年报，挖掘投资价值', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=financial%20report%20analysis%20business&image_size=landscape_16_9', 1),
      ('新能源行业白皮书', '深度剖析新能源行业发展现状与未来趋势', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=renewable%20energy%20industry%20white%20paper&image_size=landscape_16_9', 1),
      ('消费复苏专题', '追踪消费市场复苏进程，发现新消费热点', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=consumer%20recovery%20market%20analysis&image_size=landscape_16_9', 0)
    `);

    db.run(`INSERT OR IGNORE INTO topic_articles (topic_id, article_type, article_id) VALUES
      (1, 'news', 1),
      (1, 'news', 2),
      (1, 'magazine', 1),
      (2, 'magazine', 3),
      (2, 'news', 2),
      (3, 'news', 3),
      (3, 'magazine', 2),
      (4, 'news', 5),
      (4, 'magazine', 3)
    `);

    db.run(`INSERT OR IGNORE INTO redeem_codes (code, type, duration_days) VALUES
      ('FINANCE2024', 'annual', 365),
      ('SPRING2024', 'quarter', 90),
      ('WELCOME2024', 'month', 30)
    `);
  });

  db.close();
};

seedData();