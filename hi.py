# import nltk
import re
# from collections import Counter

# # Define regular expressions for each token type
# variable_RE = r'[a-zA-Z_][a-zA-Z0-9_]*\{\d+\}'
# digit_RE = r'\d+'
# DT_RE = r'whole'
# Coun_op_RE = r'\+\+|\-\-'
# Art_op_RE = r'[+\-*/^%](?:\d|\s)'
# Log_op_RE = r'&&|\|\||!'
# Com_op_RE = r'==|!=|<=|>=|<|>'
# Sp_ch_RE = r'[(){}:;,#]'
# Keywords_RE = r'if|else|default|for|printf|whole'


# # Combine all regular expressions
# token_patterns = {
#     'variable': variable_RE,
#     'digit': digit_RE,
#     'DT': DT_RE,
#     'Coun_op': Coun_op_RE,
#     'Art_op': Art_op_RE,
#     'Log_op': Log_op_RE,
#     'Com_op': Com_op_RE,
#     'Sp_ch': Sp_ch_RE,
#     'Keywords': Keywords_RE
    
# }

# # Tokenize function using NLTK
# def tokenize_with_nltk(code):
#     tokens = []
#     for pattern in token_patterns.values():
#         tokens += set(nltk.regexp_tokenize(code, pattern))
#     print("Tokens -> ",tokens)
#     return tokens

# # Count the occurrences of each token type
# def count_tokens(tokens):
#     token_counts = Counter(tokens)
#     return token_counts

# # Example code to analyze
# code = """
# whole x{12}
# whole i{1}
# for(whole i{i+1}; i<=5; i++){
#     printf("%d",i)
# }

# if(x>5 && x<=10){:
#     printf("x is greater than 5")
# else:
#     printf("x is less than or equal to 5")
# default:
#     printf("Invalid input")
# """

# # Tokenize the code using NLTK
# tokens = tokenize_with_nltk(code)

# # Count occurrences of each token type
# token_counts = count_tokens(tokens)

# # Print token counts with elements
# variable = [token for token in tokens if re.match(variable_RE, token)]
# digit = [token for token in tokens if re.match(digit_RE, token)]
# DT = ['whole']
# Coun_op = [token for token in tokens if re.match(Coun_op_RE, token)]
# Art_op = [token for token in tokens if re.match(Art_op_RE, token)]
# Log_op = [token for token in tokens if re.match(Log_op_RE, token)]
# Com_op = [token for token in tokens if re.match(Com_op_RE, token)]
# Sp_ch = [token for token in tokens if re.match(Sp_ch_RE, token)]
# Keywords = ['printf', 'for', 'if', 'else', 'default', 'whole']


# # Print token counts with elements
# print("\n Variable -> ", len(variable), variable)
# print("\n Digit -> ", len(digit), digit)
# print("\n Data Type -> ", len(DT), DT)
# print("\n Counter Operator -> ", len(Coun_op), Coun_op)
# print("\n Arithmetic Operator -> ", len(Art_op), Art_op)
# print("\n Logical Operator -> ", len(Log_op), Log_op)
# print("\n Comparison Operator -> ", len(Com_op), Com_op)
# print("\n Special Character -> ", len(Sp_ch), Sp_ch)
# print("\n Keywords -> ", len(Keywords), Keywords)










varRe = r'[/w][0-9_]*'
inp=user.input("enter: ")
if re.match