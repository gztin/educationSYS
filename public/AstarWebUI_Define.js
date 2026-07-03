/*
Company: Astar Printerlink Co., Ltd.
Product: Astar Web IME STD
Version: 7.0.23.1002
*/

// var VIRTUAL_DIR = "https://www.yuantauat.com.tw/AstarProxy/"; //URLRewrite UAT����
var VIRTUAL_DIR = "https://ebank.yuantabank.com.tw/AstarProxy/"; //URLRewrite P3
/**
 * �O�_�ȱ��y�]�t����r��Node
 * true : �ȱ��y�� data-astar �ݩ�
 * false: �L�׬O�_���]�w����r�ҭn�i�汽�y
 */
var g_ProcessKeywordAttributeOnly = true;
/**
 * �M�w�O�_�ۮe�ª�����r
 */
var g_HasOldKeywords = false;
/**
 * Dataweb�ĥΪ��A�ȼҦ�
 * true : MultiLayer
 * false: SingleLayer
 */
var g_IsMultiLayerMode = true;

const MULTILAYER_COMPANY_COUNT = 1; //DataWeb���y�r�ռƶq
var MULTILAYER_COMPANY = 0; //��JavaScript�w�]�ϥΪ��y�r��