import path from 'path';
import {fileURLToPath} from 'url';
import HtmlWebpackPlugin from 'html-webpack-plugin';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Получаем порт из переменной окружения или используем 3000 по умолчанию
const port = parseInt(process.env.PORT || '3000', 10);

export default {
    mode: 'development',
    entry: './src/main.tsx',
    output: {
        path: path.resolve(__dirname, 'dist'),
        filename: 'bundle.js',
        clean: true,
        publicPath: process.env.NODE_ENV === 'production' ? '/only/' : '/',
    },
    resolve: {
        extensions: ['.ts', '.tsx', '.js'],
        alias: {
            '@': path.resolve(__dirname, 'src'),
            '@/app': path.resolve(__dirname, 'src/app'),
            '@/pages': path.resolve(__dirname, 'src/pages'),
            '@/widgets': path.resolve(__dirname, 'src/widgets'),
            '@/features': path.resolve(__dirname, 'src/features'),
            '@/entities': path.resolve(__dirname, 'src/entities'),
            '@/shared': path.resolve(__dirname, 'src/shared'),
        },
    },
    module: {
        rules: [
            {
                test: /\.(ts|tsx|js|jsx)$/,
                exclude: /node_modules/,
                use: 'babel-loader',
            },
            {
                test: /\.css$/i,
                use: ['style-loader', 'css-loader'],
            },
            {
                test: /\.s[ac]ss$/i,
                use: ['style-loader', 'css-loader', 'sass-loader'],
            },
        ]
    },
    plugins: [
        new HtmlWebpackPlugin({
            template: './public/index.html'
        })
    ],
    devServer: {
        static: './dist',
        port: port,
        hot: true,
        open: true,
        compress: true,
        historyApiFallback: true,
        client: {
            overlay: true,
        },
    }
};
