import type { Word } from '../types';

export const wordDatabase: Word[] = [
  // 动物类
  { id: '1', word: 'cat', phonetic: '/kæt/', translation: '猫', example: 'I have a cute cat.', exampleTranslation: '我有一只可爱的猫。', category: 'animal', difficulty: 1 },
  { id: '2', word: 'dog', phonetic: '/dɒɡ/', translation: '狗', example: 'The dog is running.', exampleTranslation: '那只狗在跑。', category: 'animal', difficulty: 1 },
  { id: '3', word: 'bird', phonetic: '/bɜːrd/', translation: '鸟', example: 'A bird is singing in the tree.', exampleTranslation: '一只鸟在树上唱歌。', category: 'animal', difficulty: 1 },
  { id: '4', word: 'fish', phonetic: '/fɪʃ/', translation: '鱼', example: 'I can see many fish.', exampleTranslation: '我能看到很多鱼。', category: 'animal', difficulty: 1 },
  { id: '5', word: 'rabbit', phonetic: '/ˈræbɪt/', translation: '兔子', example: 'The rabbit likes carrots.', exampleTranslation: '兔子喜欢胡萝卜。', category: 'animal', difficulty: 2 },
  
  // 水果类
  { id: '6', word: 'apple', phonetic: '/ˈæpl/', translation: '苹果', example: 'I eat an apple every day.', exampleTranslation: '我每天吃一个苹果。', category: 'fruit', difficulty: 1 },
  { id: '7', word: 'banana', phonetic: '/bəˈnɑːnə/', translation: '香蕉', example: 'Monkeys love bananas.', exampleTranslation: '猴子喜欢香蕉。', category: 'fruit', difficulty: 1 },
  { id: '8', word: 'orange', phonetic: '/ˈɒrɪndʒ/', translation: '橙子', example: 'Orange juice is yummy.', exampleTranslation: '橙汁很好喝。', category: 'fruit', difficulty: 1 },
  { id: '9', word: 'grape', phonetic: '/ɡreɪp/', translation: '葡萄', example: 'Purple grapes are sweet.', exampleTranslation: '紫葡萄很甜。', category: 'fruit', difficulty: 2 },
  { id: '10', word: 'watermelon', phonetic: '/ˈwɔːtərmelən/', translation: '西瓜', example: 'Watermelon is cool in summer.', exampleTranslation: '夏天吃西瓜很凉快。', category: 'fruit', difficulty: 3 },
  
  // 颜色类
  { id: '11', word: 'red', phonetic: '/red/', translation: '红色', example: 'The apple is red.', exampleTranslation: '这个苹果是红色的。', category: 'color', difficulty: 1 },
  { id: '12', word: 'blue', phonetic: '/bluː/', translation: '蓝色', example: 'The sky is blue.', exampleTranslation: '天空是蓝色的。', category: 'color', difficulty: 1 },
  { id: '13', word: 'green', phonetic: '/ɡriːn/', translation: '绿色', example: 'Grass is green.', exampleTranslation: '草是绿色的。', category: 'color', difficulty: 1 },
  { id: '14', word: 'yellow', phonetic: '/ˈjeləʊ/', translation: '黄色', example: 'The sun is yellow.', exampleTranslation: '太阳是黄色的。', category: 'color', difficulty: 1 },
  { id: '15', word: 'purple', phonetic: '/ˈpɜːrpl/', translation: '紫色', example: 'I like purple flowers.', exampleTranslation: '我喜欢紫色的花。', category: 'color', difficulty: 2 },
  
  // 数字类
  { id: '16', word: 'one', phonetic: '/wʌn/', translation: '一', example: 'I have one book.', exampleTranslation: '我有一本书。', category: 'number', difficulty: 1 },
  { id: '17', word: 'two', phonetic: '/tuː/', translation: '二', example: 'Two birds are flying.', exampleTranslation: '两只鸟在飞。', category: 'number', difficulty: 1 },
  { id: '18', word: 'three', phonetic: '/θriː/', translation: '三', example: 'I see three cats.', exampleTranslation: '我看到三只猫。', category: 'number', difficulty: 1 },
  { id: '19', word: 'four', phonetic: '/fɔːr/', translation: '四', example: 'Four seasons in a year.', exampleTranslation: '一年有四季。', category: 'number', difficulty: 1 },
  { id: '20', word: 'five', phonetic: '/faɪv/', translation: '五', example: 'I have five fingers.', exampleTranslation: '我有五根手指。', category: 'number', difficulty: 1 },
  
  // 家庭成员
  { id: '21', word: 'mom', phonetic: '/mɒm/', translation: '妈妈', example: 'My mom loves me.', exampleTranslation: '我妈妈爱我。', category: 'family', difficulty: 1 },
  { id: '22', word: 'dad', phonetic: '/dæd/', translation: '爸爸', example: 'My dad is tall.', exampleTranslation: '我爸爸很高。', category: 'family', difficulty: 1 },
  { id: '23', word: 'sister', phonetic: '/ˈsɪstər/', translation: '姐妹', example: 'My sister is cute.', exampleTranslation: '我妹妹很可爱。', category: 'family', difficulty: 2 },
  { id: '24', word: 'brother', phonetic: '/ˈbrʌðər/', translation: '兄弟', example: 'My brother plays ball.', exampleTranslation: '我哥哥玩球。', category: 'family', difficulty: 2 },
  
  // 身体部位
  { id: '25', word: 'eye', phonetic: '/aɪ/', translation: '眼睛', example: 'I have two eyes.', exampleTranslation: '我有两只眼睛。', category: 'body', difficulty: 1 },
  { id: '26', word: 'ear', phonetic: '/ɪər/', translation: '耳朵', example: 'I can hear with my ears.', exampleTranslation: '我能用耳朵听。', category: 'body', difficulty: 1 },
  { id: '27', word: 'nose', phonetic: '/nəʊz/', translation: '鼻子', example: 'My nose can smell.', exampleTranslation: '我的鼻子能闻。', category: 'body', difficulty: 1 },
  { id: '28', word: 'mouth', phonetic: '/maʊθ/', translation: '嘴巴', example: 'I eat with my mouth.', exampleTranslation: '我用嘴巴吃饭。', category: 'body', difficulty: 1 },
  { id: '29', word: 'hand', phonetic: '/hænd/', translation: '手', example: 'I wave my hand.', exampleTranslation: '我挥手。', category: 'body', difficulty: 1 },
  
  // 学校物品
  { id: '30', word: 'book', phonetic: '/bʊk/', translation: '书', example: 'I read a book.', exampleTranslation: '我读一本书。', category: 'school', difficulty: 1 },
  { id: '31', word: 'pen', phonetic: '/pen/', translation: '钢笔', example: 'I write with a pen.', exampleTranslation: '我用钢笔写字。', category: 'school', difficulty: 1 },
  { id: '32', word: 'bag', phonetic: '/bæɡ/', translation: '书包', example: 'My bag is heavy.', exampleTranslation: '我的书包很重。', category: 'school', difficulty: 1 },
  { id: '33', word: 'desk', phonetic: '/desk/', translation: '书桌', example: 'I sit at my desk.', exampleTranslation: '我坐在书桌前。', category: 'school', difficulty: 1 },
  { id: '34', word: 'chair', phonetic: '/tʃeər/', translation: '椅子', example: 'The chair is blue.', exampleTranslation: '这把椅子是蓝色的。', category: 'school', difficulty: 1 },
  
  // 食物类
  { id: '35', word: 'rice', phonetic: '/raɪs/', translation: '米饭', example: 'I eat rice.', exampleTranslation: '我吃米饭。', category: 'food', difficulty: 1 },
  { id: '36', word: 'bread', phonetic: '/bred/', translation: '面包', example: 'Bread is yummy.', exampleTranslation: '面包很好吃。', category: 'food', difficulty: 1 },
  { id: '37', word: 'milk', phonetic: '/mɪlk/', translation: '牛奶', example: 'I drink milk.', exampleTranslation: '我喝牛奶。', category: 'food', difficulty: 1 },
  { id: '38', word: 'egg', phonetic: '/eɡ/', translation: '鸡蛋', example: 'I eat an egg.', exampleTranslation: '我吃一个鸡蛋。', category: 'food', difficulty: 1 },
  { id: '39', word: 'cake', phonetic: '/keɪk/', translation: '蛋糕', example: 'Birthday cake is sweet.', exampleTranslation: '生日蛋糕很甜。', category: 'food', difficulty: 1 },
  
  // 天气类
  { id: '40', word: 'sun', phonetic: '/sʌn/', translation: '太阳', example: 'The sun is hot.', exampleTranslation: '太阳很热。', category: 'weather', difficulty: 1 },
  { id: '41', word: 'rain', phonetic: '/reɪn/', translation: '雨', example: 'I like rain.', exampleTranslation: '我喜欢雨。', category: 'weather', difficulty: 1 },
  { id: '42', word: 'cloud', phonetic: '/klaʊd/', translation: '云', example: 'White clouds in sky.', exampleTranslation: '天空中有白云。', category: 'weather', difficulty: 2 },
  { id: '43', word: 'snow', phonetic: '/snəʊ/', translation: '雪', example: 'Snow is white.', exampleTranslation: '雪是白色的。', category: 'weather', difficulty: 2 },
  
  // 动作类
  { id: '44', word: 'run', phonetic: '/rʌn/', translation: '跑', example: 'I can run fast.', exampleTranslation: '我能跑得很快。', category: 'action', difficulty: 1 },
  { id: '45', word: 'jump', phonetic: '/dʒʌmp/', translation: '跳', example: 'I jump high.', exampleTranslation: '我跳得很高。', category: 'action', difficulty: 1 },
  { id: '46', word: 'walk', phonetic: '/wɔːk/', translation: '走', example: 'I walk to school.', exampleTranslation: '我走路去学校。', category: 'action', difficulty: 1 },
  { id: '47', word: 'swim', phonetic: '/swɪm/', translation: '游泳', example: 'I can swim.', exampleTranslation: '我会游泳。', category: 'action', difficulty: 2 },
  { id: '48', word: 'sing', phonetic: '/sɪŋ/', translation: '唱歌', example: 'I like to sing.', exampleTranslation: '我喜欢唱歌。', category: 'action', difficulty: 2 },
  
  // 形容词
  { id: '49', word: 'big', phonetic: '/bɪɡ/', translation: '大的', example: 'The elephant is big.', exampleTranslation: '大象很大。', category: 'adjective', difficulty: 1 },
  { id: '50', word: 'small', phonetic: '/smɔːl/', translation: '小的', example: 'The mouse is small.', exampleTranslation: '老鼠很小。', category: 'adjective', difficulty: 1 },
  { id: '51', word: 'happy', phonetic: '/ˈhæpi/', translation: '开心的', example: 'I am happy today.', exampleTranslation: '我今天很开心。', category: 'adjective', difficulty: 2 },
  { id: '52', word: 'hot', phonetic: '/hɒt/', translation: '热的', example: 'Summer is hot.', exampleTranslation: '夏天很热。', category: 'adjective', difficulty: 1 },
  { id: '53', word: 'cold', phonetic: '/kəʊld/', translation: '冷的', example: 'Winter is cold.', exampleTranslation: '冬天很冷。', category: 'adjective', difficulty: 1 },
];

export const getWordsByCategory = (category: string): Word[] => {
  return wordDatabase.filter(w => w.category === category);
};

export const getWordById = (id: string): Word | undefined => {
  return wordDatabase.find(w => w.id === id);
};

export const categories = [
  { id: 'animal', name: '动物', icon: '🐱' },
  { id: 'fruit', name: '水果', icon: '🍎' },
  { id: 'color', name: '颜色', icon: '🎨' },
  { id: 'number', name: '数字', icon: '🔢' },
  { id: 'family', name: '家人', icon: '👨‍👩‍👧‍👦' },
  { id: 'body', name: '身体', icon: '👤' },
  { id: 'school', name: '学校', icon: '🏫' },
  { id: 'food', name: '食物', icon: '🍚' },
  { id: 'weather', name: '天气', icon: '☀️' },
  { id: 'action', name: '动作', icon: '🏃' },
  { id: 'adjective', name: '形容词', icon: '⭐' },
];